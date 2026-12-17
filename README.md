# MDU-E26IXD · forår 2027

Samlet materialeoversigt til 2. semester Interaction Design (IxD), Multimediedesign.

> **Status:** Under opbygning. Datoerne følger skemaudkastet pr. 16. dec. 2026 og kan ændre sig.

## Semesterstart

| Dato | Undervisningsgang | Materialer |
| --- | --- | --- |
| 18. januar | [Semesterstart (MNOR + RACE)](undervisning/semesterstart/race-00-2027-01-18-opstart-ixd.md) | – |

## Customer Experience

- [RACE.js · webshop-casen](undervisning/customer-experience/race-js-case.md)

| Dato | Undervisningsgang | Materialer |
| --- | --- | --- |
| 20. januar | [RACE 1: Produktkort i HTML, CSS & JS](undervisning/customer-experience/race-01-2027-01-20-produktkort-i-html-css-og-js.md) | [Opgave](undervisning/customer-experience/opgave-2027-01-20-produktkort-i-html-css-og-js.md), [template](https://github.com/cederdorff/mdu-e26ixd-produktkort) |
| 22. januar | [RACE 2: React - Components, Props & lister](undervisning/customer-experience/race-02-2027-01-22-react-components-props-og-lister.md) | – |
| 29. januar | [RACE 3: React - State & conditional rendering](undervisning/customer-experience/race-03-2027-01-29-react-state-og-conditional-rendering.md) | – |
| 12. februar | [RACE 4: React Router, JSON-data & GitHub Pages](undervisning/customer-experience/race-04-2027-02-12-react-router-json-data-og-github-pages.md) | – |
| 15. februar | [RACE 5: Fra Figma til React & samarbejde med branches](undervisning/customer-experience/race-05-2027-02-15-fra-figma-til-react-og-samarbejde-med-branches.md) | – |
| 16. februar | [Produktionsdag: Gruppens repo og JSON](undervisning/customer-experience/race-05-2027-02-16-produktionsdag-gruppens-repo-og-json.md) | – |
| 17. februar | [RACE 6: Kategori- og produktside med dynamiske routes](undervisning/customer-experience/race-06-2027-02-17-kategori-og-produktside-med-dynamiske-routes.md) | – |
| 18. februar | [RACE 7: Filtrering & sortering](undervisning/customer-experience/race-07-2027-02-18-filtrering-og-sortering.md) | – |
| 19. februar | [Produktionsdag: Gør webshoppen færdig](undervisning/customer-experience/race-07-2027-02-19-produktionsdag-goer-webshoppen-faerdig.md) | – |

## Web Application

| Dato | Undervisningsgang | Materialer |
| --- | --- | --- |
| 1. april | [RACE 8: Fetch, async/await & useEffect](undervisning/web-application/race-08-2027-04-01-fetch-async-await-og-useeffect.md) | – |
| 2. april | [Selvstudie: Din første Supabase-tabel](undervisning/web-application/race-08-2027-04-02-selvstudie-din-foerste-supabase-tabel.md) | – |
| 5. april | [RACE 9: Forms & CRUD](undervisning/web-application/race-09-2027-04-05-forms-og-crud.md) | – |
| 7. april | [Selvstudie: Byg din egen CRUD-app](undervisning/web-application/race-09-2027-04-07-selvstudie-byg-din-egen-crud-app.md) | – |
| 8. april | [RACE 10: React A11y & Mobile UI](undervisning/web-application/race-10-2027-04-08-react-a11y-og-mobile-ui.md) | – |
| 9. april | [Selvstudie: Gør din app tilgængelig & klar til mobil](undervisning/web-application/race-10-2027-04-09-selvstudie-goer-din-app-tilgaengelig-og-klar-til-mobil.md) | – |
| 21. april | [RACE 11: Data og routes, filtrering & sortering](undervisning/web-application/race-11-2027-04-21-data-og-routes-filtrering-og-sortering.md) | – |
| 22. april | [Selvstudie: Detaljeside, filtre & sortering](undervisning/web-application/race-11-2027-04-22-selvstudie-detaljeside-filtre-og-sortering.md) | – |
| 23. april | [RACE 12: Relationer & datamodel](undervisning/web-application/race-12-2027-04-23-relationer-og-datamodel.md) | – |
| 26. april | [Kick-off Web App (BKI + RACE)](undervisning/web-application/race-12-2027-04-26-kick-off-web-app.md) | – |
| 18. maj | [Faciliteret vejledning](undervisning/web-application/race-12-2027-05-18-faciliteret-vejledning.md) | – |
| 28. maj | [Faciliteret vejledning](undervisning/web-application/race-12-2027-05-28-faciliteret-vejledning.md) | – |

## Opslagsværk

Opslag på tværs af forløb (setup, deploy til GitHub Pages, Supabase og `.env`) samles i [`undervisning/opslag/`](undervisning/opslag/) med links til Opslag-slides. Kommer senere.

## Slides

Reveal.js-decks ligger i [`slides/`](slides/). Kør `npm run slides:dev` lokalt. GitHub Actions bygger og deployer til GitHub Pages ved push til `main` ([`deploy.yml`](.github/workflows/deploy.yml)).

## Canvas-synkronisering

Race-siderne (`undervisning/**/race-[0-9][0-9]-*.md`) synkroniseres automatisk til Canvas ved push til `main` med [`canvas-sync.yml`](.github/workflows/canvas-sync.yml). Alt andet linkes direkte fra race-siderne. Konventionerne står i [`undervisning/README.md`](undervisning/README.md).

Workflowet springer over, indtil repo-variablen `CANVAS_COURSE_ID` (forår 2027) og secret'en `CANVAS_ACCESS_TOKEN` er sat.
