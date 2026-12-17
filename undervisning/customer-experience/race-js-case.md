# RACE.js · webshop-casen

RACE.js er en fiktiv tøjbutik, som vi bruger som gennemgående eksempel i programmering på 2. semester. Du bygger din egen webshop i dit projekt; RACE.js viser, hvordan det kan se ud i kode.

## Konceptet

- **Brand:** RACE.js er et moderne mode- og lifestylebrand, der blander sportswear, streetwear og en lille portion udviklerkultur.
- **Tagline:** _Style without exceptions._
- **Logo:** et semikolon (`;`), som går igen på produkterne og i designet.
- **Tone:** legende, farverig og selvsikker. Kodereferencerne er diskrete og ligger mest i produktnavnene. Butikken skal føles som et rigtigt modebrand, ikke som merchandise til udviklere.
- **Sprog:** Brugerfladen og produkterne er på engelsk, og priserne er i DKK.

## Visuel identitet

- Kraftige farver sammen med bløde pastelfarver og farveblokke.
- Rene, minimalistiske layouts med god luft.
- Store, kvadratiske produktbilleder i en ensartet fotostil.
- Moderne sans-serif-typografi.
- Undgå mørke, sortdominerede designs, retro-æstetik og genkendelige elementer fra eksisterende sportsbrands.

## Produkterne

| id | name | category | price | color | stock |
| --- | --- | --- | --- | --- | --- |
| 1 | Hello World Tee | T-shirts | 249 | Coral | 24 |
| 2 | Runtime Sneakers | Shoes | 899 | Multicolor | 12 |
| 3 | Callback Hoodie | Hoodies | 599 | Blue | 18 |
| 4 | Async Windbreaker | Jackets | 799 | Purple | 8 |
| 5 | Semicolon Cap | Accessories | 199 | Lime | 32 |
| 6 | Loop Shorts | Shorts | 349 | Turquoise | 15 |
| 7 | Syntax Cap | Accessories | 199 | Orange | 0 |
| 8 | Compiler Sneakers | Shoes | 849 | Blue | 21 |
| 9 | Console Hoodie | Hoodies | 549 | Pink | 21 |

Syntax Cap har `stock: 0` og er derfor udsolgt.

## Datastrukturen

Produkterne ligger i `products.js` som et array af objekter. Ét produkt ser sådan ud:

```js
{
  id: 1,
  name: "Hello World Tee",
  brand: "RACE.js",
  description: "Oversized cotton T-shirt with a signature semicolon logo.",
  category: "T-shirts",
  price: 249,
  color: "Coral",
  sizes: ["XS", "S", "M", "L", "XL"],
  image: "images/hello-world-tee.webp",
  stock: 24,
  onSale: false
}
```

Du bruger ikke alle felter fra start. De kommer i brug, efterhånden som webshoppen vokser:

| Gang | Felter |
| --- | --- |
| RACE 1–2 | `name`, `category`, `price`, `image` |
| RACE 3 | `stock` (udsolgt) |
| RACE 4 | Samme data, nu som `products.json` |
| RACE 6 | `description`, `sizes`, `brand`, `color` (detaljeside) |
| RACE 7 | `price`, `stock` og `onSale` til filtrering og sortering |

## Design tokens

Farver og afstande ligger som CSS-variabler øverst i `styles.css`:

| Token | Værdi | Bruges til |
| --- | --- | --- |
| `--color-bg` | `#faf7f2` | Sidens baggrund |
| `--color-surface` | `#ffffff` | Produktkort |
| `--color-text` | `#1f1d2b` | Tekst |
| `--color-muted` | `#5f5b6d` | Kategori og sekundær tekst |
| `--color-accent` | `#f05a3c` | Semikolon og favorit-hjerte |
| `--color-blue` | `#2f45d8` | Header |
| `--color-lavender` | `#ece3fb` | Footer |

## Eksempelprojekterne

- **RACE 1:** `mdu-e26ixd-produktkort` – produktgriddet i HTML, CSS og vanilla JavaScript.
- **Fra RACE 2:** `mdu-e26ixd-webshop` – samme side i React med Vite. Der er én branch pr. undervisningsgang, og `main` er altid den nyeste.

Begge projekter bruger den samme `products.js` og den samme `styles.css`, så du kan sammenligne vanilla og React direkte.
