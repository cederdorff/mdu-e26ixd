# Opgave: Produktkort i HTML, CSS & JS - 20-01-2027

## Formål

Du bygger et grid af produktkort til RACE.js. Du starter med to kort, der er skrevet i hånden i HTML, og slutter med en løsning, hvor der ikke står ét eneste produkt i HTML'en. JavaScript laver alle kortene ud fra en liste med data.

Hvorfor skal JavaScript lave kortene, når du lige så godt kunne skrive dem i HTML? Fordi indholdet på en rigtig side næsten aldrig står i koden. Produkter, priser og lager ligger i en database eller et andet system, og de ændrer sig hele tiden. Koden beskriver, _hvordan_ et produkt ser ud. Dataene bestemmer, _hvilke_ produkter der vises.

Du kunne skrive den færdige løsning på ti linjer. Men så ser du ikke, _hvorfor_ den ser sådan ud. Derfor arbejder du dig frem i fem trin, hvor hvert trin løser et problem, som det forrige trin har vist dig. Til sidst har du præcis den måde at tænke på, som React bygger på i RACE 2.

<hr style="margin: 2rem 0;">

## Sådan bruger du opgaven

- **Kernen** er trin 1–5. Ekstraopgaverne kan du springe over.
- Hvert trin slutter med **Tjek**. Når tjekket passer, har du en version, der virker. Commit den, før du går videre.
- Hvis noget går i stykker, så gå tilbage til det sidste tjek, der virkede.
- Nogle trin har **Prøv en fejl**. Lav fejlen med vilje, og se, hvad der sker. Så kender du den, når den kommer af sig selv.
- Sidder du fast, så se [Sidder du fast?](#sidder-du-fast) eller fold løsningen til trinnet ud. Skriv den af, og sørg for, at du kan forklare hver linje.
- Kode og kommentarer er på engelsk. Brugerfladen er også på engelsk, fordi RACE.js er et engelsksproget brand.

<hr style="margin: 2rem 0;">

## Oversigt

[Før du koder](#client-server) ser du, hvordan en side kommer fra en server ind i din browser, og du lærer Network-fanen i DevTools at kende. Derefter bygger du siden i fem trin:

| Trin | Du bygger | Problemet, du løser |
| --- | --- | --- |
| [1](#trin-1) | Et tredje kort i HTML | Ingen endnu. Du mærker, hvordan det er at kopiere HTML |
| [2](#trin-2) | Ét kort ud fra et objekt med `renderProduct(product)` | Data og HTML er blandet sammen |
| [3](#trin-3) | Tre kort med den samme funktion | Den samme HTML er kopieret til hvert produkt |
| [4](#trin-4) | Alle kort fra et array med `renderProducts()` | Én linje kode pr. produkt |
| [5](#trin-5) | Ni kort fra `products.js`, og tre ændringer i dataene | Dataene ligger midt i koden og kan kun ændres af dig |

**Du er klar, når:** Siden viser produkterne fra `products.js`, `#product-grid` er tom i `index.html`, og du kan forklare to ting med din egen kode: forskellen på en parameter og et argument, og [hvorfor det er smart](#hvorfor), at siden laves ud fra data.

<hr style="margin: 2rem 0;">

<a id="client-server"></a>

## Før du koder · Sådan kommer en side ind i din browser

**Hvad:** Når du åbner en hjemmeside, taler to systemer sammen. Din browser er **clienten**, og computeren, der har filerne, er **serveren**. Clienten sender en **request** ("giv mig `index.html`"), og serveren sender et **response** tilbage med en statuskode og indholdet. `200` betyder, at det gik godt, og `404` betyder, at filen ikke findes.

En side er ikke én fil, men mange. Browseren henter først HTML'en, læser den og opdager, at den også skal bruge CSS, JavaScript og billeder. Hver fil er sin egen request og sit eget response.

**Hvorfor:** Alt, hvad du bygger på 2. semester, er kommunikation mellem client og server. I dag henter browseren filer. I Web App henter din React-app data fra en database på præcis samme måde. Kan du se kommunikationen, kan du også finde fejlen, når noget ikke bliver hentet.

**Hvordan:** Du kan se kommunikationen i fanen **Network** i DevTools.

1. Åbn løsningen på [cederdorff.com/mdu-e26ixd-produktkort](https://cederdorff.com/mdu-e26ixd-produktkort/) i Chrome.
2. Åbn DevTools (<kbd>Cmd</kbd> + <kbd>Option</kbd> + <kbd>I</kbd> på Mac, <kbd>F12</kbd> på Windows), og vælg fanen **Network**.
3. Sæt flueben i **Disable cache**, og genindlæs siden. Nu ser du alle requests fra start.

**Prøv selv:** Find svarene i Network-fanen:

- Hvor mange requests skal der til for at vise siden? (Tallet står nederst i fanen.)
- Hvilken fil bliver hentet først? Hvorfor lige den?
- Klik på `products.js`. Under **Headers** kan du se **Request URL**, **Request Method** (`GET`) og **Status Code**. Under **Response** kan du se selve filen, som serveren sendte.
- Se i kolonnen **Initiator**: hvem bad om `products.js`?
- Billederne bliver hentet efter JavaScript-filerne. Hvorfor ikke sammen med `styles.css`? (Tip: kig i `index.html`. Står billederne der?)
- Hvilken fil er størst? Brug kolonnen **Size**.
- Skriv en adresse, der ikke findes, fx [cederdorff.com/mdu-e26ixd-produktkort/findes-ikke](https://cederdorff.com/mdu-e26ixd-produktkort/findes-ikke). Hvilken statuskode får du?

Prøv bagefter et andet site, du selv vælger, fx en webshop, du bruger. Hvor mange requests er der, og hvad er det for nogle typer? Brug filtrene **Doc**, **CSS**, **JS**, **Img** og **Fetch/XHR** øverst i fanen.

<details>
<summary><strong>Se svarene for RACE.js</strong></summary>

- 14 requests: `index.html`, `styles.css`, `app.js`, `products.js`, 9 billeder og `favicon.svg`.
- `index.html` kommer først. Det er den, der fortæller browseren, hvilke andre filer siden skal bruge.
- `app.js` bad om `products.js`, fordi browseren først opdager `import`, når den har hentet `app.js`.
- Billederne står ikke i `index.html`. De bliver først til `<img>`-elementer, når `renderProduct` har lavet kortene med `innerHTML`, og først da beder browseren om dem. Derfor kommer de efter JavaScript.
- Billederne er de største filer. HTML, CSS og JavaScript er små til sammenligning.
- En adresse, der ikke findes, giver `404`.

</details>

**Din egen computer som server:** Når du åbner dit projekt med Live Server, kører der en lille server på din egen computer. Adressen starter med `127.0.0.1` eller `localhost`, som betyder "denne computer". Client og server er det samme sted, men de taler stadig sammen med requests og responses, og du kan se dem i Network-fanen. Det er også grunden til, at `import` ikke virker, hvis du dobbeltklikker på `index.html`: så er der ingen server, og browseren nægter at hente moduler.

<hr style="margin: 2rem 0;">

<a id="kom-i-gang"></a>

## Kom i gang

1. Gå til [mdu-e26ixd-produktkort](https://github.com/cederdorff/mdu-e26ixd-produktkort), og klik på **Use this template** → **Create a new repository**. Lad **Include all branches** være slået fra.
2. Giv dit repo et navn, fx `race-produktkort`, og opret det på din egen GitHub-konto.
3. Clone dit nye repo, og åbn mappen i VS Code.
4. Højreklik på `index.html`, og vælg **Open with Live Server**. Har du ikke Live Server, så installér udvidelsen [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) først.
5. Åbn DevTools i browseren (<kbd>Cmd</kbd> + <kbd>Option</kbd> + <kbd>I</kbd> på Mac, <kbd>F12</kbd> på Windows), og vælg fanen **Console**. Hav den åben hele dagen.

**Tjek:** Du ser RACE.js med to produktkort: Hello World Tee og Runtime Sneakers.

Kig rundt i filerne. `styles.css` er færdig, så du skal ikke ændre i den. `products.js` får du først brug for i trin 5. Du skriver din kode i `app.js`.

<hr style="margin: 2rem 0;">

<a id="trin-1"></a>

## Trin 1 · HTML i hånden

**Hvad:** Du laver et tredje produktkort ved at kopiere HTML.

**Hvordan:** Kopiér hele `<article class="product-card">…</article>` for et af kortene i `index.html`, og ret det til **Callback Hoodie**:

| Felt | Værdi |
| --- | --- |
| Kategori | `Hoodies` |
| Navn | `Callback Hoodie` |
| Pris | `599 DKK` |
| Billede | `images/callback-hoodie.webp` |

Husk både `src` og `alt` på billedet.

**Tjek:** Der er tre kort på siden.

**Hvorfor videre?** Det virkede, men tænk over, hvad du lige gjorde. Og tænk på, hvordan en rigtig webshop fungerer:

- **Data ændrer sig hele tiden.** Priser bliver sat ned, varer bliver udsolgt, nye produkter kommer til, og gamle forsvinder. Nogle gange flere gange om dagen.
- **Data kommer et andet sted fra.** Produkterne ligger i en database eller et system, hvor andre end udviklerne vedligeholder dem. Den, der lægger en ny hoodie ind, skriver ikke HTML.
- **Du kender ikke dataene, når du skriver koden.** Koden skal virke, uanset om der er 3 produkter eller 3.000.

Hardcoded HTML holder kun, så længe indholdet aldrig ændrer sig, og det gør det næsten aldrig på en rigtig side. RACE.js har 9 produkter, og en rigtig webshop har hundredvis. Hvert kort er den samme HTML med andre værdier. Skal designet af kortet ændres, fx med en ny klasse, skal du rette det i alle kort, og du glemmer garanteret ét. Problemet er, at **dataene** (navn, pris, billede) og **HTML'en** (hvordan et kort ser ud) er blandet sammen.

<hr style="margin: 2rem 0;">

<a id="trin-2"></a>

## Trin 2 · Ét produkt som data

Først skiller du data og HTML ad. Det sker i tre små skridt, så du hele tiden kan se, at det virker.

### 2a. Et objekt

**Hvad:** Et objekt samler data, der hører sammen, under ét navn. Hvert stykke data har en nøgle (`name`) og en værdi (`"Hello World Tee"`).

**Hvordan:** Lav et objekt i `app.js` til Hello World Tee med `name`, `category`, `price` og `image`, og gem det i `const tee`. Log det i console:

```js
console.log(tee);
console.log(tee.name);
```

**Tjek:** Du kan se hele objektet og navnet `Hello World Tee` i console.

**Prøv en fejl:** Log `tee.nmae`. Du får `undefined` og ikke en fejl. JavaScript siger ikke fra, når du staver en nøgle forkert. Mangler en værdi på siden senere, så tjek stavningen først.

<details>
<summary><strong>Se løsningen til 2a</strong></summary>

```js
const tee = {
  name: "Hello World Tee",
  category: "T-shirts",
  price: 249,
  image: "images/hello-world-tee.webp"
};

console.log(tee);
console.log(tee.name);
```

`price` er et tal og ikke en tekst, så der er ingen anførselstegn. Det får betydning, når du skal regne med priser senere.

</details>

### 2b. Ét kort ud fra objektet

**Hvad:** En template literal er en tekst mellem backticks (`` ` ``), hvor du kan sætte værdier ind med `${…}`. Du bruger den til at lave kortets HTML ud fra objektet.

**Hvordan:**

1. Kopiér HTML'en til Hello World Tee-kortet fra `index.html` ind i en template literal i `app.js`.
2. Erstat værdierne med `${tee.name}`, `${tee.category}`, `${tee.price}` og `${tee.image}`.
3. Find griddet med `document.querySelector("#product-grid")`, og tilføj kortet med `innerHTML +=`.
4. Slet Hello World Tee-kortet i `index.html`.

Du kan slette `console.log` fra 2a nu.

**Tjek:** Kortet ser ud som før, men det kommer nu fra JavaScript. Det står sidst i griddet, fordi `+=` tilføjer til sidst.

**Prøv en fejl:** Skriv `${tee}` i stedet for `${tee.name}`. Så står der `[object Object]` på kortet. Det er JavaScripts måde at vise et helt objekt som tekst på. Du skal altid vælge en bestemt værdi med punktum.

**Tip:** Skriv `/*html*/` lige foran backticken, og installér udvidelsen **es6-string-html** i VS Code. Så får HTML'en i din template literal farver, ligesom i en `.html`-fil.

<details>
<summary><strong>Se løsningen til 2b</strong></summary>

```js
const tee = {
  name: "Hello World Tee",
  category: "T-shirts",
  price: 249,
  image: "images/hello-world-tee.webp"
};

const productGrid = document.querySelector("#product-grid");

productGrid.innerHTML += /*html*/ `
  <article class="product-card">
    <img class="product-card__image" src="${tee.image}" alt="${tee.name}" />
    <p class="product-card__category">${tee.category}</p>
    <h2 class="product-card__name">${tee.name}</h2>
    <p class="product-card__price">${tee.price} DKK</p>
  </article>
`;
```

</details>

### 2c. Pak det ind i en funktion

**Hvad:** En funktion er en navngiven blok kode, du kan køre igen og igen. En **parameter** er funktionens input, og her hedder den `product`.

**Hvordan:** Flyt koden fra 2b (alt undtagen objektet) ind i en funktion `renderProduct(product)`. Inde i funktionen skriver du `product` i stedet for `tee`. Kald den bagefter med `renderProduct(tee)`.

**Tjek:** Siden ser ud præcis som før. Det er pointen: funktionen ændrer ikke, _hvad_ der sker. Den gør koden klar til at blive genbrugt.

**Prøv en fejl:** Glem kaldet `renderProduct(tee)`. Så sker der ingenting. En funktion kører først, når du kalder den.

<details>
<summary><strong>Se løsningen til 2c</strong></summary>

```js
const tee = {
  name: "Hello World Tee",
  category: "T-shirts",
  price: 249,
  image: "images/hello-world-tee.webp"
};

// product is the parameter: a name for whatever product we pass in
function renderProduct(product) {
  const productGrid = document.querySelector("#product-grid");

  productGrid.innerHTML += /*html*/ `
    <article class="product-card">
      <img class="product-card__image" src="${product.image}" alt="${product.name}" />
      <p class="product-card__category">${product.category}</p>
      <h2 class="product-card__name">${product.name}</h2>
      <p class="product-card__price">${product.price} DKK</p>
    </article>
  `;
}

renderProduct(tee);
```

</details>

<hr style="margin: 2rem 0;">

<a id="trin-3"></a>

## Trin 3 · Genbrug funktionen

**Hvad:** Nu får du gavn af funktionen. Den samme kode laver et kort til ethvert produkt, du giver den.

**Hvordan:** Lav et objekt til Runtime Sneakers (`Shoes`, `899`, `images/runtime-sneakers.webp`) og et til Callback Hoodie (`Hoodies`, `599`, `images/callback-hoodie.webp`). Kald `renderProduct` med hvert af dem. Slet de sidste kort i `index.html`, så `#product-grid` er tom.

**Tjek:** Tre kort, og alle kommer fra JavaScript.

**Parameter vs. argument:** Inde i funktionen hedder produktet altid `product`. Det er **parameteren**. Det, du sender med, når du kalder funktionen, er `tee`, `sneakers` eller `hoodie`. Det er **argumentet**. Parameteren er pladsen, og argumentet er det, der bliver lagt på pladsen.

```js
renderProduct(tee); //      product is tee
renderProduct(sneakers); // product is sneakers
renderProduct(hoodie); //   product is hoodie
```

**Hvorfor videre?** HTML'en står nu ét sted, men du skriver stadig én linje pr. produkt. Med 9 produkter er det 9 kald, og du skal selv huske at tilføje et nyt, hver gang der kommer et produkt.

<details>
<summary><strong>Se løsningen til trin 3</strong></summary>

```js
const tee = {
  name: "Hello World Tee",
  category: "T-shirts",
  price: 249,
  image: "images/hello-world-tee.webp"
};

const sneakers = {
  name: "Runtime Sneakers",
  category: "Shoes",
  price: 899,
  image: "images/runtime-sneakers.webp"
};

const hoodie = {
  name: "Callback Hoodie",
  category: "Hoodies",
  price: 599,
  image: "images/callback-hoodie.webp"
};

function renderProduct(product) {
  // Same function as in 2c
}

renderProduct(tee);
renderProduct(sneakers);
renderProduct(hoodie);
```

</details>

<hr style="margin: 2rem 0;">

<a id="trin-4"></a>

## Trin 4 · En liste og en løkke

### 4a. Et array

**Hvad:** Et array er en liste. Her er det en liste af objekter, og det er præcis sådan, data til en webshop typisk ser ud.

**Hvordan:** Saml de tre objekter i `const products = [tee, sneakers, hoodie]`. Log `products.length` og `products[1].name`.

**Tjek:** Console viser `3` og `Runtime Sneakers`.

**Prøv en fejl:** Log `products[3]`. Du får `undefined`, fordi arrays tæller fra 0. Det sidste produkt er `products[2]`.

### 4b. En løkke, der logger

**Hvad:** En `for...of`-løkke kører den samme kode én gang for hvert element i et array.

**Hvordan:** Lav en `for...of`-løkke over `products`, der logger `product.name`.

**Tjek:** Console viser tre navne.

### 4c. En løkke, der viser kortene

**Hvordan:** Kald `renderProduct(product)` i løkken i stedet for at logge, og slet de tre enkelte kald fra trin 3. Pak løkken ind i en funktion `renderProducts()`, og kald den.

**Tjek:** Tre kort, og der står ikke ét eneste produktnavn i løkken.

**Hvorfor videre?** Løkken er ligeglad med, hvor mange produkter der er. Tilføjer du et fjerde objekt til arrayet, kommer der et fjerde kort uden en ny linje kode. Men dataene ligger stadig midt i din kode, og i en rigtig webshop kommer de et andet sted fra.

<details>
<summary><strong>Se løsningen til trin 4</strong></summary>

```js
// tee, sneakers and hoodie as in trin 3

const products = [tee, sneakers, hoodie];

function renderProduct(product) {
  // Same function as in 2c
}

function renderProducts() {
  for (const product of products) {
    renderProduct(product);
  }
}

renderProducts();
```

</details>

<hr style="margin: 2rem 0;">

<a id="trin-5"></a>

## Trin 5 · Data fra en anden fil

### 5a. Importér dataene

**Hvad:** `products.js` indeholder alle ni produkter og deler dem med `export`. Med `import` henter du dem ind i `app.js`. Det virker, fordi `app.js` er et modul (`type="module"` i `index.html`).

**Hvordan:** Slet dine tre objekter og dit array i `app.js`. Skriv i stedet øverst i filen:

```js
import { products } from "./products.js";
```

**Tjek:** Ni kort, og du har ikke ændret en eneste linje i `renderProduct` eller `renderProducts`. Åbn Network-fanen, og genindlæs siden. Nu er der en request til `products.js`, ligesom på løsningen i [Før du koder](#client-server).

**Typisk fejl:** Glemmer du at slette dit eget array, står der i console, at `products` allerede er erklæret (`has already been declared`). Der må kun være ét `products`.

<details>
<summary><strong>Se den fulde løsning</strong></summary>

```js
import { products } from "./products.js";

function renderProduct(product) {
  const productGrid = document.querySelector("#product-grid");

  productGrid.innerHTML += /*html*/ `
    <article class="product-card">
      <img class="product-card__image" src="${product.image}" alt="${product.name}" />
      <p class="product-card__category">${product.category}</p>
      <h2 class="product-card__name">${product.name}</h2>
      <p class="product-card__price">${product.price} DKK</p>
    </article>
  `;
}

function renderProducts() {
  for (const product of products) {
    renderProduct(product);
  }
}

renderProducts();
```

Løsningen ligger også på `main` i [mdu-e26ixd-produktkort](https://github.com/cederdorff/mdu-e26ixd-produktkort/blob/main/app.js).

</details>

### 5b. Data ændrer sig

**Hvad:** Det er mandag morgen, og RACE.js sender dig tre ændringer til webshoppen:

1. **Syntax Cap** er sat ned fra 199 til 149 kr.
2. Der er kommet et nyt produkt: **Promise Tee** (`T-shirts`, 279 kr.). Brug billedet `images/hello-world-tee.webp`, indtil det rigtige foto er klar.
3. **Loop Shorts** er udgået og skal fjernes.

**Hvordan:** Ret _kun_ i `products.js`. Ret prisen, tilføj et nyt objekt sidst i arrayet, og slet objektet til Loop Shorts. Husk kommaet mellem objekterne.

**Tjek:** Siden viser ni kort: Syntax Cap koster 149 DKK, Promise Tee står sidst, og Loop Shorts er væk. Du har ikke rørt `index.html` eller `app.js`.

**Tænk tilbage på trin 1:** Hvor skulle du have rettet, hvis kortene stadig var skrevet i hånden? Og hvad hvis der var 30 ændringer, og de kom hver dag?

<details>
<summary><strong>Se løsningen til 5b</strong></summary>

Prisen på Syntax Cap:

```js
price: 149,
```

Det nye produkt sidst i arrayet. Det har de samme nøgler som de andre produkter, selvom kortet kun bruger nogle af dem:

```js
{
  id: 10,
  name: "Promise Tee",
  brand: "RACE.js",
  description: "Relaxed T-shirt that always resolves to a good outfit.",
  category: "T-shirts",
  price: 279,
  color: "Lavender",
  sizes: ["S", "M", "L", "XL"],
  image: "images/hello-world-tee.webp",
  stock: 40,
  onSale: false
}
```

Loop Shorts fjerner du ved at slette hele objektet fra `{` til `},`.

</details>

<hr style="margin: 2rem 0;">

<a id="hvorfor"></a>

## Hvorfor er det smart?

Du har nu en **datadrevet** side. Koden beskriver, _hvordan_ et produkt ser ud. Dataene bestemmer, _hvilke_ produkter der vises.

**Din kode virker, uanset hvor mange produkter der er, hvilke produkter det er, og hvor mange felter de har.** `renderProducts` kender ikke et eneste produkt. Den laver bare et kort til hvert objekt i arrayet, og `renderProduct` bruger kun de fire felter, den skal bruge.

**Prøv selv:** Ret midlertidigt i `products.js`, og genindlæs efter hver ændring:

- Slet alle produkter undtagen ét. Så er der ét kort.
- Gør arrayet tomt: `export const products = [];`. Så er der ingen kort, men heller ingen fejl.
- Kopiér alle produkterne ind to gange. Så er der dobbelt så mange kort.

Du har ikke ændret en eneste linje i `app.js`. Fortryd ændringerne bagefter med <kbd>Cmd</kbd>/<kbd>Ctrl</kbd> + <kbd>Z</kbd> eller i Source Control.

Det er smart af fire grunde, og du har prøvet dem alle i dag:

| | Hardcoded HTML (trin 1) | Datadrevet (trin 5) |
| --- | --- | --- |
| **Data ændrer sig** | Du finder og retter hvert kort i HTML'en | Du retter dataene, og siden følger med (5b) |
| **Mange eller få produkter** | Én blok HTML pr. produkt | Den samme kode til 0, 3, 9 eller 3.000 produkter (trin 4, 5a og Prøv selv) |
| **Designet ændrer sig** | Du retter hvert eneste kort | Du retter ét sted i `renderProduct` ([ekstra 2](#ekstraopgaver)) |
| **Hvem ændrer indholdet?** | Kun en, der kan skrive HTML | Alle, der kan ændre dataene, også uden at kunne kode |

På en rigtig side kommer dataene sjældent fra en fil i projektet. De ligger i en database eller et andet system, hvor andre vedligeholder dem, og de ændrer sig hele tiden. Du kender dem ikke, når du skriver koden. Derfor skal koden kunne vise _de data, der er_, uanset hvad de er.

Det er også grunden til, at du ikke skulle ændre i funktionerne i 5a: koden er den samme, uanset hvor dataene kommer fra. I RACE 4 kommer de fra en JSON-fil, og i Web App kommer de fra en database via en request til en server, præcis som `products.js` i Network-fanen.

<hr style="margin: 2rem 0;">

<a id="i-react"></a>

## I React

I RACE 2 bygger du det samme grid i React, med de samme data og den samme CSS. Det, du har lavet i dag, går igen:

| I dag | I React |
| --- | --- |
| `renderProduct(product)` | Komponenten `ProductCard`, som modtager et produkt som props |
| Template literal med `${product.name}` | JSX med `{name}` |
| `for...of` og `innerHTML +=` | `map()`, og React sætter kortene ind i DOM'en |
| `import { products } from "./products.js"` | Præcis det samme |

Den største forskel: i dag skriver `renderProduct` selv i DOM'en. I React _returnerer_ komponenten sin HTML, og React sørger for at vise den.

<hr style="margin: 2rem 0;">

<a id="sidder-du-fast"></a>

## Sidder du fast?

- **Siden er tom, og der står en CORS-fejl i console?** Du har åbnet `index.html` direkte. Brug **Open with Live Server**.
- **`Cannot read properties of null (reading 'innerHTML')`?** `querySelector` fandt ikke griddet. Tjek, at du skriver `"#product-grid"` med `#`, og at id'et i `index.html` er det samme.
- **`[object Object]` på kortet?** Du har skrevet `${product}` i stedet for fx `${product.name}`.
- **`undefined` på kortet?** Tjek stavningen af nøglen, fx `product.nmae`.
- **Billedet vises ikke?** Åbn Network-fanen, og genindlæs. Står billedet med rødt og `404`, findes filen ikke på den adresse, browseren spurgte efter. Tjek stien: den skal være `images/…` uden `/` foran, og filnavnet skal passe præcist.
- **Kortene kommer to gange?** Du kalder både `renderProduct` enkeltvis og i løkken. Slet de enkelte kald.
- **`Uncaught SyntaxError`?** Se linjenummeret i console. Ofte mangler en backtick, en `}` eller et komma mellem to nøgler i et objekt.

### Brug AI som tutor

Du må gerne bruge AI til at forstå et begreb, en fejlbesked eller en linje kode, men ikke til at skrive koden for dig. Bed om en forklaring frem for kode, fx:

> Forklar, hvad `${product.name}` gør i denne linje, og hvorfor der står `product` og ikke `tee`. Skriv ikke ny kode til mig.

Tjek altid svaret: Kører koden, og kan du selv forklare den bagefter? Den kode, du afleverer, skal du kunne forklare linje for linje.

<hr style="margin: 2rem 0;">

<a id="refleksion"></a>

## Refleksion

Tal med sidemanden:

- Hvad var det første problem, du mærkede i trin 1, og hvilket trin løste det?
- Hvad er forskellen på `product` og `tee` i `renderProduct(tee)`?
- Hvorfor skulle du ikke ændre i funktionerne i trin 5?
- Hvem i en rigtig virksomhed ændrer produkterne i en webshop? Hvorfor er det vigtigt, at de ikke skal røre koden?
- Hvad skal du ændre, hvis alle kort skal vise farven på produktet? Hvor mange steder?

<hr style="margin: 2rem 0;">

<a id="ekstraopgaver"></a>

## Ekstraopgaver

### Ekstra 1: Pris i dansk format

Lav en funktion `formatPrice(price)`, der _returnerer_ prisen i dansk format, og brug den i `renderProduct`:

```js
price.toLocaleString("da-DK", { style: "currency", currency: "DKK" });
```

**Tjek:** Alle kort viser fx `249,00 kr.`. Du har kun ændret ét sted.

Læg mærke til `return`: `renderProduct` skriver selv i DOM'en, men `formatPrice` giver en værdi tilbage til den, der kaldte den.

<details>
<summary><strong>Se løsningen til ekstra 1</strong></summary>

```js
// price is the parameter. In formatPrice(249), 249 is the argument.
function formatPrice(price) {
  return price.toLocaleString("da-DK", { style: "currency", currency: "DKK" });
}
```

I `renderProduct`:

```js
<p class="product-card__price">${formatPrice(product.price)}</p>
```

</details>

### Ekstra 2: Vis farven

Vis `product.color` på hvert kort, fx under kategorien.

**Tjek:** Alle ni kort viser en farve, og du har kun ændret ét sted. Sammenlign med trin 1: Hvor mange steder skulle du have rettet dengang?
