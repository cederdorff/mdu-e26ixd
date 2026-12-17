# RACE 1: Produktkort i HTML, CSS & JS - 20-01-2027

## Formål

Programmering på 2. semester starter med noget, du kender fra 1. semester: HTML, CSS og JavaScript. I dag bygger du et grid af produktkort til RACE.js, en fiktiv tøjbutik, som du kommer til at møde hele semesteret.

Du starter med kort, der er skrevet i hånden i HTML, og arbejder dig frem trin for trin, til JavaScript laver alle kortene ud fra en liste med data. Det er sådan, rigtige sider virker: indholdet ligger i en database eller et andet system og ændrer sig hele tiden, så det giver sjældent mening at skrive det direkte i koden. Koden beskriver, hvordan et produkt ser ud, og dataene bestemmer, hvilke produkter der vises. Hvert trin løser et problem, som det forrige trin har vist dig. Undervejs genopfrisker du objekter, funktioner, arrays og løkker, og du lærer at hente data fra en anden fil med `import` og `export`.

Før du koder, ser du, hvordan webbet hænger sammen: din browser (client) beder en server om filer, og serveren svarer. Du lærer at se den kommunikation i Network-fanen i DevTools. Den skal du bruge hele semesteret, og i Web App henter du data på præcis samme måde.

Fokus er JavaScript, og især funktioner: hvad en parameter er, og hvad et argument er. Det er fundamentet for React, som du starter på i RACE 2.

<hr style="margin: 2rem 0;">

## Forberedelse

- Sørg for, at VS Code og Git virker, og at du kan logge ind på GitHub. Det satte vi op til semesterstarten.
- Installér udvidelsen [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) i VS Code.
- Læs om [RACE.js-casen](https://github.com/cederdorff/mdu-e26ixd/blob/main/undervisning/customer-experience/race-js-case.md), så du kender brandet og produkterne.
- Er JavaScript fra 1. semester lidt rusten, så kig på [objekter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects) og [funktioner](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions) på MDN.

<hr style="margin: 2rem 0;">

## Agenda

**Dagens arbejdsrytme:** Fra kort skrevet i hånden til en liste, der renderes. Fem trin, og efter hvert trin virker siden.

<details style="margin-left: 1.5rem;">
<summary><strong>1. Hvor skal vi hen?</strong></summary>
<ul>
<li>Kort demo af den færdige RACE.js-webshop i React. Det er der, du er om nogle uger.</li>
<li>RACE.js-casen: brand, produkter og data.</li>
<li>Programmering på 2. semester: JavaScript er fokus, og funktioner er den røde tråd.</li>
</ul>
</details>

<details style="margin-left: 1.5rem;">
<summary><strong>2. Sådan hænger webbet sammen: client og server</strong></summary>
<ul>
<li>Webbet er kommunikation mellem to systemer: din browser (client) sender en request, og en server sender et response med en statuskode og indholdet.</li>
<li>En side er mange filer: først HTML, derefter CSS, JavaScript og billeder. Hver fil er sin egen request.</li>
<li>Network-fanen i Chrome DevTools: vi undersøger løsningen på <a href="https://cederdorff.com/mdu-e26ixd-produktkort/">cederdorff.com/mdu-e26ixd-produktkort</a>. Hvor mange requests, i hvilken rækkefølge, og hvorfor kommer billederne til sidst?</li>
<li>Prøv selv på et andet site, og find en <code>404</code>.</li>
<li>Live Server er en server på din egen computer (<code>localhost</code>). Derfor virker <code>import</code> kun med Live Server.</li>
</ul>
</details>

<details style="margin-left: 1.5rem;">
<summary><strong>3. Kom i gang</strong></summary>
<ul>
<li>Opret dit eget repo fra templaten med <strong>Use this template</strong>, og clone det.</li>
<li>Åbn siden med Live Server, og hav console i DevTools åben.</li>
<li>Kig på filerne: <code>index.html</code>, <code>styles.css</code>, <code>products.js</code> og en tom <code>app.js</code>.</li>
</ul>
</details>

<details style="margin-left: 1.5rem;">
<summary><strong>4. Trin 1–2: Fra HTML til data</strong></summary>
<ul>
<li>Trin 1: Lav et tredje kort i hånden, og mærk problemet med kopieret HTML. I en rigtig webshop ændrer priser, lager og produkter sig hele tiden, og dataene kommer fra en database, ikke fra HTML.</li>
<li>Trin 2: Ét produkt som et objekt, ét kort med en template literal, <code>querySelector</code> og <code>innerHTML +=</code>, og til sidst koden pakket ind i <code>renderProduct(product)</code>.</li>
<li>Console og DevTools som værktøj: log værdier, og læs fejlbeskeder.</li>
</ul>
</details>

<details style="margin-left: 1.5rem;">
<summary><strong>5. Det her er JavaScript: parameter og argument</strong></summary>
<ul>
<li>Trin 3: Den samme funktion laver tre kort: <code>renderProduct(tee)</code>, <code>renderProduct(sneakers)</code> og <code>renderProduct(hoodie)</code>.</li>
<li>Parameteren er pladsen (<code>product</code>), og argumentet er det, der bliver lagt på pladsen (<code>tee</code>).</li>
</ul>
</details>

<details style="margin-left: 1.5rem;">
<summary><strong>6. Trin 4–5: Fra liste til modul</strong></summary>
<ul>
<li>Trin 4: Et array af objekter og en <code>for...of</code>-løkke i <code>renderProducts()</code>.</li>
<li>Trin 5: Data fra <code>products.js</code> med <code>import</code> og <code>export</code>. Ni kort uden at ændre en eneste linje i funktionerne, og en ny request til <code>products.js</code> i Network-fanen.</li>
<li>Data ændrer sig: tre ændringer fra RACE.js (ny pris, nyt produkt og et produkt, der udgår) klares kun i <code>products.js</code>.</li>
<li>Hvorfor er det smart? Koden virker, uanset hvor mange produkter der er, og hvilke det er: prøv med ét produkt, et tomt array og dobbelt så mange.</li>
</ul>
</details>

<details style="margin-left: 1.5rem;">
<summary><strong>7. AI som tutor</strong></summary>
<ul>
<li>På 2. semester bruger du AI som tutor: til at forklare et begreb, en fejlbesked eller en linje kode.</li>
<li>Bed om en forklaring frem for kode, og tjek svaret: Kører det, og kan du selv forklare det?</li>
<li>Der må ikke være kode i din aflevering, som du ikke kan forklare linje for linje.</li>
</ul>
</details>

<details style="margin-left: 1.5rem;">
<summary><strong>8. Opsamling og næste gang</strong></summary>
<ul>
<li>Hvorfor ser løsningen ud, som den gør? Hvert trin løste et problem fra det forrige.</li>
<li>Siden er datadrevet: ændrer dataene sig, ændrer siden sig, uden at du rører koden.</li>
<li>Live-demo: RACE retter en pris i <code>products.js</code> på GitHub. Når siden er deployet, genindlæser vi <a href="https://cederdorff.com/mdu-e26ixd-produktkort/">løsningen</a> med Network-fanen åben. En anden har ændret dataene et andet sted, og siden er ændret for alle, uden at koden er rørt.</li>
<li>I RACE 2 bygger du det samme grid i React: <code>renderProduct</code> bliver til komponenten <code>ProductCard</code>, og løkken bliver til <code>map()</code>.</li>
</ul>
</details>

<hr style="margin: 2rem 0;">

## Materialer

- **Opgave:**
  - [Opgave: Produktkort i HTML, CSS & JS](https://github.com/cederdorff/mdu-e26ixd/blob/main/undervisning/customer-experience/opgave-2027-01-20-produktkort-i-html-css-og-js.md) – fem trin med tjek, fejl du kan prøve, løsninger og ekstraopgaver
- **Kode:**
  - [Template: mdu-e26ixd-produktkort](https://github.com/cederdorff/mdu-e26ixd-produktkort) – opret dit eget repo med **Use this template**
  - [Løsning](https://github.com/cederdorff/mdu-e26ixd-produktkort/tree/main) – branchen `main`
  - [Løsningen live](https://cederdorff.com/mdu-e26ixd-produktkort/) – den side, vi undersøger i Network-fanen
- **Casen:**
  - [RACE.js · webshop-casen](https://github.com/cederdorff/mdu-e26ixd/blob/main/undervisning/customer-experience/race-js-case.md)
- **Webbet og Network-fanen:**
  - [Sådan virker webbet](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works) (MDN)
  - [En oversigt over HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview) (MDN)
  - [HTTP-statuskoder](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status) (MDN)
  - [Network-fanen i Chrome DevTools](https://developer.chrome.com/docs/devtools/network) (Chrome for Developers)
- **JavaScript på MDN:**
  - [Objekter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects)
  - [Funktioner](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions)
  - [`for...of`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of)
  - [Template literals](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals)
  - [`querySelector`](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector)
  - [`innerHTML`](https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML)
  - [Moduler med `import` og `export`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)
- **GitHub:**
  - [Opret et repo fra en template](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template)
