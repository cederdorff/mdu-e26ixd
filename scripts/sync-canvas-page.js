#!/usr/bin/env node

import { readFile } from "node:fs/promises";
import { basename, resolve } from "node:path";
import process from "node:process";
import { marked } from "marked";

const args = process.argv.slice(2);
const flags = new Set(args.filter((arg) => arg.startsWith("--")));
const fileArgument = args.find((arg) => !arg.startsWith("--"));

if (!fileArgument || flags.has("--help")) {
  console.log(`
Brug:
  npm run canvas:preview -- <markdown-fil>
  npm run canvas:sync -- <markdown-fil> [--publish] [--notify]

Standardadfærd:
  preview       Udskriver titel og Canvas-HTML uden API-kald.
  sync          Opretter siden som kladde eller opdaterer en eksisterende side.
                Opdaterer også et entydigt tilknyttet modul og modulpunkt.
                Ligger siden ikke i et modul, lægges den i modulet med samme
                navn, eller et nyt upubliceret modul oprettes. Har titlen en
                dato, placeres modulet efter dato, ellers sidst i kurset.
  --exact-title Matcher kun sider og moduler med præcis samme titel, inklusive
                dato. Bruges, når flere undervisningsgange har samme titel.
  --publish     Publicerer siden. Uden flaget bevares status på eksisterende sider.
  --notify      Beder Canvas om at sende opdateringsnotifikation.
`);
  process.exit(flags.has("--help") ? 0 : 1);
}

await loadLocalEnv(resolve(".env"));

const sourcePath = resolve(fileArgument);
const markdown = await readFile(sourcePath, "utf8");
const { title, bodyMarkdown } = splitTitle(markdown);
checkTitleDate(title, sourcePath);
const body = await marked.parse(bodyMarkdown, {
  gfm: true,
  breaks: false,
});

if (!flags.has("--push")) {
  console.log(`Titel: ${title}\n`);
  console.log(body.trim());
  process.exit(0);
}

const baseUrl = requiredEnv("CANVAS_BASE_URL").replace(/\/$/, "");
const courseId = requiredEnv("CANVAS_COURSE_ID");
const token = requiredEnv("CANVAS_ACCESS_TOKEN");
const pagesUrl = `${baseUrl}/api/v1/courses/${encodeURIComponent(courseId)}/pages`;

const matches = pickMatches(await findPagesByTitle(pagesUrl, title, token), (page) => page.title, title);
if (matches.length > 1) {
  throw new Error(`Canvas har flere sider med titlen "${title}". Omdøb dubletterne, før du synkroniserer.`);
}

const existingPage = matches[0];
const endpoint = existingPage
  ? `${pagesUrl}/${encodeURIComponent(existingPage.url)}`
  : pagesUrl;
const method = existingPage ? "PUT" : "POST";
const form = new URLSearchParams();

form.set("wiki_page[title]", title);
form.set("wiki_page[body]", body);
form.set("wiki_page[notify_of_update]", String(flags.has("--notify")));

if (!existingPage) {
  form.set("wiki_page[editing_roles]", "teachers");
}

if (!existingPage || flags.has("--publish")) {
  form.set("wiki_page[published]", String(flags.has("--publish")));
}

const page = await canvasRequest(endpoint, token, {
  method,
  headers: { "Content-Type": "application/x-www-form-urlencoded" },
  body: form,
});

const action = existingPage ? "Opdateret" : "Oprettet";
console.log(`${action}: ${page.title}`);
console.log(`${baseUrl}/courses/${courseId}/pages/${page.url}`);
console.log(`Status: ${page.published ? "publiceret" : "kladde"}`);

if (flags.has("--sync-module")) {
  await syncLinkedModule({ baseUrl, courseId, page, token });
}

function splitTitle(source) {
  const lines = source.replace(/^\uFEFF/, "").split(/\r?\n/);
  const titleIndex = lines.findIndex((line) => /^#\s+\S/.test(line));

  if (titleIndex === -1) {
    throw new Error("Markdown-filen skal have en H1-titel (# Titel). Titel bruges som Canvas-sidens navn.");
  }

  const title = lines[titleIndex].replace(/^#\s+/, "").trim();
  lines.splice(titleIndex, 1);
  return { title, bodyMarkdown: lines.join("\n").trim() };
}

// Race pages are always named "Initials - Title - dd-mm-yyyy", e.g. "RACE - Produktkort i HTML, CSS & JS - 20-01-2027".
// The date must match the file name (race-01-2027-01-20-...).
function checkTitleDate(title, path) {
  const match = basename(path).match(/^race-\d+-(\d{4})-(\d{2})-(\d{2})-/);
  if (!match) return;

  const [, year, month, day] = match;
  const date = `${day}-${month}-${year}`;
  const format = /^[A-ZÆØÅ]+(?:\/[A-ZÆØÅ]+)* - .+ - \d{2}-\d{2}-\d{4}$/;

  if (!format.test(title) || !title.endsWith(` - ${date}`)) {
    throw new Error(`Titlen skal have formatet "Initialer - Titel - ${date}", fx "# RACE - ${titleKey(title)} - ${date}".`);
  }
}

// Pages and modules are matched on the title alone, so new initials or a new date rename them instead of creating new ones.
function titleKey(title) {
  return title
    .trim()
    .replace(/\s+-\s+\d{2}-\d{2}-\d{4}$/, "")
    .replace(/^[A-ZÆØÅ]+(?:\/[A-ZÆØÅ]+)*\s+-\s+/, "");
}

// An exact title always wins. Without one, a single match on the title alone is renamed (new date or initials),
// unless --exact-title is set. Several matches without an exact one are left to the caller to report.
function pickMatches(candidates, getTitle, title) {
  const exact = candidates.filter((candidate) => getTitle(candidate).trim() === title);
  if (exact.length > 0 || flags.has("--exact-title")) return exact;
  return candidates;
}

async function findPagesByTitle(pagesUrl, title, token) {
  const searchUrl = new URL(pagesUrl);
  searchUrl.searchParams.set("search_term", titleKey(title));
  searchUrl.searchParams.set("per_page", "100");
  const pages = await canvasRequest(searchUrl, token);
  return pages.filter((page) => titleKey(page.title) === titleKey(title));
}

async function syncLinkedModule({ baseUrl, courseId, page, token }) {
  const sequenceUrl = new URL(`${baseUrl}/api/v1/courses/${encodeURIComponent(courseId)}/module_item_sequence`);
  sequenceUrl.searchParams.set("asset_type", "Page");
  sequenceUrl.searchParams.set("asset_id", page.url);

  const sequence = await canvasRequest(sequenceUrl, token);
  const linkedItems = sequence.items
    .map((entry) => entry.current)
    .filter((item) => item?.type === "Page" && item.page_url === page.url);
  const moduleIds = [...new Set(linkedItems.map((item) => item.module_id))];

  if (moduleIds.length === 0) {
    await addPageToModule({ baseUrl, courseId, page, token });
    return;
  }

  if (moduleIds.length > 1) {
    throw new Error(`Siden findes i ${moduleIds.length} moduler. Modulnavne blev ikke ændret automatisk.`);
  }

  const moduleId = moduleIds[0];
  const linkedModule = sequence.modules.find((module) => module.id === moduleId);
  if (!linkedModule) {
    throw new Error(`Canvas returnerede modulpunktet, men ikke modul ${moduleId}.`);
  }

  if (linkedModule.name.startsWith(">>>")) {
    console.log("Modulnavn: skillemodul (>>>) — navnet blev ikke ændret.");
  } else if (linkedModule.name !== page.title) {
    const form = new URLSearchParams();
    form.set("module[name]", page.title);
    await canvasRequest(
      `${baseUrl}/api/v1/courses/${encodeURIComponent(courseId)}/modules/${encodeURIComponent(moduleId)}`,
      token,
      {
        method: "PUT",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: form,
      },
    );
    console.log(`Modulnavn opdateret: ${page.title}`);
  } else {
    console.log("Modulnavn: allerede synkroniseret.");
  }

  for (const item of linkedItems) {
    if (item.title === page.title) continue;
    const form = new URLSearchParams();
    form.set("module_item[title]", page.title);
    await canvasRequest(
      `${baseUrl}/api/v1/courses/${encodeURIComponent(courseId)}/modules/${encodeURIComponent(moduleId)}/items/${encodeURIComponent(item.id)}`,
      token,
      {
        method: "PUT",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: form,
      },
    );
    console.log(`Modulpunkt opdateret: ${page.title}`);
  }
}

// Puts the page in the module with the same name, or creates that module (unpublished).
async function addPageToModule({ baseUrl, courseId, page, token }) {
  const modulesUrl = `${baseUrl}/api/v1/courses/${encodeURIComponent(courseId)}/modules`;
  const searchUrl = new URL(modulesUrl);
  searchUrl.searchParams.set("search_term", titleKey(page.title));
  searchUrl.searchParams.set("per_page", "100");

  const modules = await canvasRequest(searchUrl, token);
  const matches = pickMatches(
    modules.filter((module) => titleKey(module.name) === titleKey(page.title)),
    (module) => module.name,
    page.title,
  );

  if (matches.length > 1) {
    throw new Error(`Canvas har flere moduler med navnet "${page.title}". Siden blev ikke tilføjet til et modul.`);
  }

  let module = matches[0];

  if (module) {
    console.log(`Modul fundet: ${module.name}`);
  } else {
    const position = await datePosition(modulesUrl, page.title, token);
    const fields = { "module[name]": page.title };
    if (position) fields["module[position]"] = String(position);

    module = await canvasRequest(modulesUrl, token, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(fields),
    });

    // The create endpoint has no publish option, so make sure the new module is unpublished.
    await canvasRequest(`${modulesUrl}/${encodeURIComponent(module.id)}`, token, {
      method: "PUT",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ "module[published]": "false" }),
    });

    console.log(`Modul oprettet (upubliceret, position ${module.position}): ${module.name}`);
  }

  await canvasRequest(`${modulesUrl}/${encodeURIComponent(module.id)}/items`, token, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      "module_item[type]": "Page",
      "module_item[page_url]": page.url,
      "module_item[title]": page.title,
    }),
  });

  console.log(`Modulpunkt tilføjet: ${page.title}`);
}

// The first dd-mm-yyyy in a name, as yyyymmdd, so "Creative Craft - 04-01-2027 - 15-01-2027" sorts by its start date.
function nameDate(name) {
  const match = name.match(/(\d{2})-(\d{2})-(\d{4})/);
  return match ? Number(`${match[3]}${match[2]}${match[1]}`) : null;
}

// Position for a new module: right after the last module with the same or an earlier date.
async function datePosition(modulesUrl, name, token) {
  const date = nameDate(name);
  if (!date) return null;

  const listUrl = new URL(modulesUrl);
  listUrl.searchParams.set("per_page", "100");
  const modules = await canvasRequest(listUrl, token);
  const dated = modules.filter((module) => nameDate(module.name));
  if (dated.length === 0) return null;

  const earlier = dated.filter((module) => nameDate(module.name) <= date);
  if (earlier.length === 0) return Math.min(...dated.map((module) => module.position));
  return Math.max(...earlier.map((module) => module.position)) + 1;
}

async function canvasRequest(url, token, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  });

  const responseText = await response.text();
  let data;
  try {
    data = responseText ? JSON.parse(responseText) : null;
  } catch {
    data = responseText;
  }

  if (!response.ok) {
    const message = typeof data === "string" ? data : JSON.stringify(data);
    throw new Error(`Canvas API ${response.status} ${response.statusText}: ${message}`);
  }

  return data;
}

function requiredEnv(name) {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`${name} mangler. Kopiér .env.example til .env, og udfyld værdien.`);
  }
  return value;
}

async function loadLocalEnv(path) {
  let source;
  try {
    source = await readFile(path, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") return;
    throw error;
  }

  for (const line of source.split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!match || line.trimStart().startsWith("#")) continue;

    const [, name, rawValue] = match;
    const value = rawValue.replace(/^(['"])(.*)\1$/, "$2");
    if (process.env[name] === undefined) process.env[name] = value;
  }
}
