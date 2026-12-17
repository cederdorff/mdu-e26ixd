# Repository guidance

## Formål og sprog

- Repoet indeholder undervisningsmateriale og Reveal.js-slides til Interaction Design.
- Skriv elevvendt indhold på naturligt dansk; behold tekniske termer på engelsk, når det er mest præcist.
- Match tone, begreber og undervisningsmodeller fra tidligere materiale. Opfind ikke en ny model, hvis en eksisterende kan genbruges.

## E26: faste beslutninger

Holdet MDU-E26IXD: 2. semester forår 2027 og 3. semester efterår 2027. Planen for RACE-gangene ligger i `planlaegning/plan-2027.md` og må ikke deployes. `deploy.yml` deployer kun slides, så der må ikke linkes til planen fra elevvendt materiale.

- **Én stak over fire forløb:** JavaScript, React, Vite og React Router (declarative mode). Ingen Next.js. Data i CX som `products.js`, derefter `products.json`; fra Web App `fetch` mod Supabase REST (ikke supabase-js).
- **Case:** RACE.js, et fiktivt tøjbrand. Se `undervisning/customer-experience/race-js-case.md` for brand, produkter, datastruktur og tokens. Brugerflade og data på engelsk, priser i DKK.
- **Eksempelprojekter:** RACE 1 i `mdu-e26ixd-produktkort` (vanilla). Fra RACE 2 i `mdu-e26ixd-webshop` (React), én branch pr. undervisningsgang, `main` er den nyeste. De studerende opretter selv deres React-projekt med `npm create vite@latest` og rydder op.
- **Styling:** Én `styles.css` med design tokens som CSS-variabler, samme filnavn i vanilla og React. Opdeling i en CSS-fil pr. komponent fra RACE 5. CSS Modules først på 3. semester.
- **Kode:** Simpel, læsbar og uden unødige abstraktioner. Kommentarer og identifiers på engelsk; kun kommentarer, der forklarer dagens læringspointe.
- **AI-progression:** tutor (2.1) → makker (2.2) → reviewer (3.1) → værktøj (3.2).
- **Slides:** Ingen emojis, ingen tidsangivelser for de studerende, og opgaveslides skal kunne løses uden undervisningssiden.

## Struktur

- Materialer organiseres efter forløb i `undervisning/`, og typen står i filnavnet. Kun `race-nr-*.md` (fx `race-01-…`) synkroniseres til Canvas. Opgaver (`opgave-*.md`), cases og opslag (`undervisning/opslag/`) linkes til GitHub, og slides linkes til Pages. Se `undervisning/README.md`.
- Links fra race-sider skal være absolutte, og `#`-overskriften har altid formatet `Initialer - Titel - dd-mm-yyyy` (fx `# RACE - Produktkort i HTML, CSS & JS - 20-01-2027`). Den bliver navnet på side og modul på Canvas.

## Arbejd fokuseret

- Læs kun filer, der er relevante for den aktuelle undervisningsgang, plus den nærmeste tidligere reference.
- Bevar brugerens eksisterende ændringer, og undgå brede reformateringer.
- Saml relaterede rettelser i én implementeringsrunde og hold værktøjsoutput samt slutrapport kort.
- Brug kun webresearch, når opgaven kræver aktuelle fakta, eksterne kilder eller verifikation.

## Reveal.js-slides

- Match tidligere Reveal.js-decks i struktur, styling og tone.
- Genbrug `slides/shared/`, eksisterende modeller, komponenter og mønstre fra det nærmeste relevante deck.
- Bevar et klart match mellem undervisningssiden i `undervisning/` og det tilhørende deck i `slides/`.
- Brug beskrivende filnavne med små bogstaver og bindestreger til assets i `slides/assets/`.
- Angiv altid sprog på Markdown-kodeblokke og en relevant `language-*`-klasse på HTML `<code>`-elementer, så syntax highlighting virker.
- Brug ikke speaker notes eller `<aside class="notes">` i Reveal.js-slides. Fjern dem, hvis de findes i det deck, du redigerer.
- Angiv nødvendige kildehenvisninger synligt på slidet eller i den tilhørende undervisningsside.
- Kontrollér tekstombrydning, overlap og billedbeskæring på ændrede slides.

## Verifikation

- Ved ændringer i Reveal.js HTML/CSS: saml build og visuel QA til sidst, og kør `npm run slides:build` én gang efter den samlede rettelsesrunde.
- Kontrollér primært ændrede slides; gennemgå hele decket ved større struktur- eller stylingændringer.
- Ved rene Markdown- eller README-rettelser er et slide-build normalt ikke nødvendigt.
