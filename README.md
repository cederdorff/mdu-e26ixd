# MDU-E26IXD · forår 2027

Samlet materialeoversigt til 2. semester Interaction Design (IxD), Multimediedesign.

> **Status:** Under opbygning. Datoerne følger skemaudkastet pr. 16. dec. 2026 og kan ændre sig.

## Semesterstart

| Dato | Undervisningsgang | Materialer |
| --- | --- | --- |
| 18. januar | Semesterstart (MNOR + RACE) | – |

## Customer Experience

- [RACE.js · webshop-casen](undervisning/customer-experience/race-js-case.md)

| Dato | Undervisningsgang | Materialer |
| --- | --- | --- |
| 20. januar | [RACE 1: Produktkort i HTML, CSS & JS](undervisning/customer-experience/race-01-2027-01-20-produktkort-i-html-css-og-js.md) | [Opgave](undervisning/customer-experience/opgave-2027-01-20-produktkort-i-html-css-og-js.md), [template](https://github.com/cederdorff/mdu-e26ixd-produktkort) |
| 22. januar | RACE 2: React - Components, Props & lister | – |
| 29. januar | RACE 3: React - State & conditional rendering | – |
| 12. februar | RACE 4: React Router, JSON-data & GitHub Pages | – |
| 15. februar | RACE 5: Fra Figma til React & samarbejde med branches | – |
| 17. februar | RACE 6: Kategori- og produktside med dynamiske routes | – |
| 18. februar | RACE 7: Filtrering & sortering | – |

## Web Application

| Dato | Undervisningsgang | Materialer |
| --- | --- | --- |
| 1. april | RACE 8: Fetch, async/await & useEffect | – |
| 2. april | Selvstudie: Din første Supabase-tabel | – |
| 5. april | RACE 9: Forms & CRUD | – |
| 7. april | Selvstudie: Byg din egen CRUD-app | – |
| 8. april | RACE 10: React A11y & Mobile UI | – |
| 9. april | Selvstudie: Gør din app tilgængelig & klar til mobil | – |
| 21. april | RACE 11: Data og routes, filtrering & sortering | – |
| 22. april | Selvstudie: Detaljeside, filtre & sortering | – |
| 23. april | RACE 12: Relationer & datamodel | – |
| 18. maj | Faciliteret vejledning | – |
| 28. maj | Faciliteret vejledning | – |

## Opslagsværk

Opslag på tværs af forløb (setup, deploy til GitHub Pages, Supabase og `.env`) samles i [`undervisning/opslag/`](undervisning/opslag/) med links til Opslag-slides. Kommer senere.

## Slides

Reveal.js-decks ligger i [`slides/`](slides/). Kør `npm run slides:dev` lokalt. GitHub Actions bygger og deployer til GitHub Pages ved push til `main` ([`deploy.yml`](.github/workflows/deploy.yml)).

## Canvas-synkronisering

Race-siderne (`undervisning/**/race-[0-9][0-9]-*.md`) synkroniseres automatisk til Canvas ved push til `main` med [`canvas-sync.yml`](.github/workflows/canvas-sync.yml). Alt andet linkes direkte fra race-siderne. Konventionerne står i [`undervisning/README.md`](undervisning/README.md).

Workflowet springer over, indtil repo-variablen `CANVAS_COURSE_ID` (forår 2027) og secret'en `CANVAS_ACCESS_TOKEN` er sat.
