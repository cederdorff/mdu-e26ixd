# Undervisning

Her ligger materialerne til de undervisningsgange, som RACE er ansvarlig for. Materialerne er organiseret efter forløb, ikke efter type. Typen står i filnavnet.

```text
undervisning/
├── semesterstart/
│   └── race-00-2027-01-18-opstart-ixd.md       # RACE/MNOR - Opstart IXD - 18-01-2027
├── customer-experience/
│   ├── race-01-2027-01-20-produktkort-i-html-css-og-js.md
│   ├── opgave-2027-01-20-produktkort-i-html-css-og-js.md
│   └── race-js-case.md
├── web-application/
│   └── race-08-2027-04-01-fetch-async-await-og-useeffect.md
└── opslag/
    └── deploy-til-github-pages.md
```

Slides ligger ikke her, men i [`slides/`](../slides/), fordi Vite bygger og deployer dem.

## Hvad bor hvor?

| Type | Filnavn | Ligger | Studerende ser det |
| --- | --- | --- | --- |
| Undervisningsside | `race-nr-yyyy-mm-dd-kort-titel.md` | Forløbets mappe | På Canvas. Synkroniseres automatisk |
| Opgave | `opgave-yyyy-mm-dd-kort-titel.md` | Forløbets mappe | På GitHub, via link fra undervisningssiden |
| Case, guide og andet til ét forløb | Beskrivende navn, fx `race-js-case.md` | Forløbets mappe | På GitHub, via link |
| Opslag på tværs af forløb | Beskrivende navn, fx `deploy-til-github-pages.md` | `opslag/` | På GitHub, via link |
| Slides | Mappen `slides/forloeb-nr/`, fx `slides/customer-experience-01/` | `slides/` | På GitHub Pages, via link |
| Kodeeksempler | Egne repos, fx `mdu-e26ixd-produktkort` og `mdu-e26ixd-webshop` | GitHub | Via link og GitHub template |

Kun filer, der starter med `race-` og et nummer (`race-01-…`), kommer på Canvas. Derfor kommer `race-js-case.md` ikke med. Alt andet linkes til der, hvor det ligger.

## Undervisningssider og Canvas

- Brug nummeret fra skemaet, så filerne sorteres i undervisningsrækkefølge. Semesterstart bruger `00`. Gange uden eget RACE-nummer (selvstudier, produktionsdage, kick-off og faciliteret vejledning) får nummeret fra den forrige RACE-gang, fx `race-08-2027-04-02-selvstudie-din-foerste-supabase-tabel.md`. Datoen i filnavnet sørger for rækkefølgen.
- Alle RACE-sider for semestret findes allerede, også dem, der kun har skabelonen, og deres titler matcher siderne på Canvas. Ret ikke i titlen, når du udfylder en side.
- `#`-overskriften har **altid** formatet `Initialer - Titel - dd-mm-yyyy`, fx `# RACE - Produktkort i HTML, CSS & JS - 20-01-2027` eller `# MNOR/RACE - Semesterstart - 18-01-2027`. Den bliver navnet på både siden og modulet på Canvas. Scriptet stopper med en fejl, hvis formatet ikke passer, eller hvis datoen ikke passer med filnavnet. Ret aldrig titlen direkte på Canvas.
- Scriptet finder siden og modulet ud fra titlen alene, uden initialer og dato. Flyttes en undervisningsgang, eller skifter initialerne, så ret filnavnet og overskriften. Så bliver den eksisterende side og det eksisterende modul omdøbt, og der oprettes ikke nye. Ændres selve titlen, oprettes en ny side.
- Hver side indeholder formål, forberedelse, agenda og materialer. Brug samme opbygning som de eksisterende sider.
- Links skal være absolutte, fordi relative links ikke virker på Canvas:
  - Opgaver, cases og opslag: `https://github.com/cederdorff/mdu-e26ixd/blob/main/undervisning/...`
  - Slides: `https://cederdorff.com/mdu-e26ixd/slides/customer-experience-01/`
- Undervisningssiden er en oversigt. Trin, kode og løsninger hører til i opgaven.

### Sådan synkroniseres

Ved push til `main` synkroniserer [`canvas-sync.yml`](../.github/workflows/canvas-sync.yml) de race-sider, der er ændret. Kør workflowet manuelt under **Actions** for at synkronisere alle sider.

- **Første gang** oprettes siden som kladde på Canvas. Findes der et modul med samme navn, lægges siden ind i det. Ellers oprettes et upubliceret modul, som placeres efter datoen i navnet (efter det sidste modul med samme eller tidligere dato). Publicér selv modul og side. Derefter opdaterer synkroniseringen både siden og navnet på modulet.
- **Opsætning:** Workflowet springer over, indtil repo-variablen `CANVAS_COURSE_ID` er sat under **Settings → Secrets and variables → Actions**. Tokenet ligger i secret'en `CANVAS_ACCESS_TOKEN`.
- **Lokalt:** `npm run canvas:preview -- <fil>` viser HTML'en, som Canvas får, uden at kalde Canvas.
- **Samme titel flere gange** (fx "Faciliteret vejledning" på to datoer): Et eksakt titelmatch vinder altid. Ved oprettelse af flere sider med samme titel på én gang bruges `--exact-title`, så scriptet ikke omdøber den første i stedet for at oprette den næste.

## Opgaver

- Opgaven har samme dato og korte titel som undervisningssiden, så de er nemme at parre.
- Opbygning: formål, sådan bruger du opgaven, oversigt, trin med **Tjek**, sidder du fast?, refleksion og ekstraopgaver. Løsninger foldes ud med `<details>`.
- Opgaveslides skal kunne løses uden opgaven. Opgaven er den fulde version med mere hjælp.

## Repoets README

Tilføj links til undervisningsgangen og dens materialer i [repositoryets README](../README.md), så den fungerer som semesterets samlede indholdsfortegnelse.
