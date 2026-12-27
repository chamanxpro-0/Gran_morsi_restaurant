export type Tag = "v" | "gf" | "pb";

export interface MenuItem {
  name: string;
  desc?: string;
  price: number;
  tags?: Tag[];
  img?: string;
  hot?: string;
}

export interface MenuGroup {
  title: string;
  note?: string;
  items: MenuItem[];
}

export interface MenuCategory {
  id: string;
  label: string;
  blurb?: string;
  groups: MenuGroup[];
}

export const MENU: MenuCategory[] = [
  {
    id: "piccoli",
    label: "Piccoli",
    blurb: "Small bites & greens to open the table",
    groups: [
      {
        title: "Piccoli Morsi",
        note: "small bites to share",
        items: [
          {
            name: "Polpette",
            desc: "Meatballs that Beat Bobby Flay",
            price: 21,
            hot: "Beat Bobby Flay",
            img: "/images/polpette.png",
          },
          {
            name: "Whipped Ricotta",
            desc: "Local honey",
            price: 19,
            tags: ["v"],
          },
          {
            name: "Eggplant & Zucchini",
            desc: "Mint yogurt",
            price: 23,
            tags: ["v", "gf"],
          },
        ],
      },
      {
        title: "Verdura",
        note: "greens",
        items: [
          {
            name: "Caesar",
            desc: "Kale, sesame, nori, focaccia parmigiano-reggiano",
            price: 21,
          },
          {
            name: "Insalata",
            desc: "Petite lettuces, fennel, cherry tomato, radish, vinaigrette",
            price: 19,
            tags: ["pb", "v", "gf"],
          },
        ],
      },
      {
        title: "Morsi",
        note: "bites",
        items: [
          {
            name: "Burrata",
            desc: "Beets, pesto, pignoli, tomato",
            price: 20,
            tags: ["v", "gf"],
            img: "/images/burrata.png",
          },
          {
            name: "Fritto Misto",
            desc: "Calamari, cherry peppers, arrabbiata",
            price: 27,
            tags: ["gf"],
          },
          { name: "Arancini", desc: "Calabrian chili aioli", price: 16, tags: ["v"] },
          {
            name: "Artichokes",
            desc: "Pecorino, toasted garlic, ciabatta crumbs",
            price: 22,
            tags: ["v"],
          },
        ],
      },
    ],
  },
  {
    id: "pizza",
    label: "Pizza",
    blurb: "Sourdough with local organic flour, baked in the brick oven",
    groups: [
      {
        title: "From the brick oven",
        items: [
          {
            name: "Margherita",
            desc: "Fior di latte, San Marzano tomatoes, basil",
            price: 24,
            tags: ["v"],
            img: "/images/margherita.png",
          },
          {
            name: "Palermo",
            desc: "Tomato passata, oregano, pecorino",
            price: 23,
            tags: ["v"],
          },
          {
            name: "Forest Mushroom",
            desc: "Truffle, scallions, fontina",
            price: 29,
            tags: ["v"],
          },
          { name: "Fig & Prosciutto", desc: "Arugula, goat cheese", price: 29 },
          {
            name: "Carbone",
            desc: "Spicy sausage, broccoli rabe, smoked mozzarella, Calabrian honey",
            price: 29,
          },
        ],
      },
    ],
  },
  {
    id: "pasta",
    label: "Pasta",
    blurb: "Handcrafted daily · gluten-free pasta +$4",
    groups: [
      {
        title: "Handcrafted pasta",
        items: [
          {
            name: "Gnocchi",
            desc: "Lamb sugo, squash, scamorza",
            price: 39,
            img: "/images/gnocchi.png",
          },
          {
            name: "Squid Ink Pappardelle",
            desc: "Shrimp, arrabbiata, pangrattato",
            price: 38,
          },
          { name: "Tagliatelle", desc: "Bolognese", price: 34 },
          {
            name: "Linguine",
            desc: "Cacio e pepe",
            price: 29,
            tags: ["v"],
            img: "/images/cacio.png",
          },
          { name: "Bucatini", desc: "Carbonara", price: 32 },
          {
            name: "Agnolotti",
            desc: "Butternut squash, brown butter, sage",
            price: 34,
            tags: ["v"],
          },
        ],
      },
    ],
  },
  {
    id: "grandi",
    label: "Grandi",
    blurb: "Big bites & sides",
    groups: [
      {
        title: "Grandi Morsi",
        note: "big bites",
        items: [
          {
            name: "Veal Chop Milanese",
            desc: "16 oz, burrata, wild greens, preserved lemon aioli",
            price: 84,
            img: "/images/veal.png",
          },
          { name: "New York Strip", desc: "14 oz, black pepper crust", price: 62, tags: ["gf"] },
          {
            name: "Striped Bass Piccata",
            desc: "Lemon, capers",
            price: 44,
            tags: ["gf"],
          },
          {
            name: "Salmon Saltimbocca",
            desc: "Prosciutto di Parma, sage",
            price: 43,
            tags: ["gf"],
          },
          {
            name: "Chicken Scarpariello",
            desc: "Sweet sausage, agrodolce",
            price: 39,
            tags: ["gf"],
          },
        ],
      },
      {
        title: "Contorni",
        note: "sides",
        items: [
          {
            name: "Wild Shrooms",
            desc: "Truffle",
            price: 19,
            tags: ["pb", "v", "gf"],
          },
          { name: "Broccoli Rabe", desc: "Garlic, chilies", price: 18, tags: ["v", "gf"] },
          {
            name: "Herb Roasted Potatoes",
            desc: "Parmigiano-reggiano",
            price: 15,
            tags: ["v", "gf"],
          },
          { name: "Beets", desc: "Feta, hazelnuts", price: 15, tags: ["v", "gf"] },
        ],
      },
    ],
  },
  {
    id: "bar",
    label: "Bar",
    blurb: "Cocktails, spritz & zero-proof",
    groups: [
      {
        title: "Cocktails",
        items: [
          {
            name: "Il Giardino",
            desc: "Vodka, St. Germain, rosemary, basil, lime, peach bitters, egg white",
            price: 21,
          },
          {
            name: "Spicy Marg",
            desc: "Clarified milk punch, tequila, amaretto, orange, Calabrian chilies",
            price: 21,
          },
          {
            name: "Negroni Bianco",
            desc: "Gin, Carpano Bianco, Cocchi Americano, Montenegro, grapefruit",
            price: 21,
          },
          {
            name: "Vecchio Stile",
            desc: "Bourbon, orange liqueur, walnut, bitters, smoked cedar",
            price: 22,
          },
          {
            name: "Paloma Italiana",
            desc: "Mezcal, tequila, Montenegro, grapefruit, chili salt",
            price: 22,
          },
          {
            name: "Cappuccino Martini",
            desc: "Espresso, Mr. Black, Irish cream, Ancho Reyes",
            price: 23,
          },
        ],
      },
      {
        title: "Spritz",
        items: [
          {
            name: "Limoncello Spritz",
            desc: "Housemade limoncello, prosecco, ginger honey, soda",
            price: 19,
          },
          {
            name: "Fiore",
            desc: "Gin, prosecco, elderflower, chamomile, lavender, honey, lemon",
            price: 20,
          },
          { name: "Lambrusco Spritz", desc: "Rum, Licor 43, beet, lemon", price: 20 },
        ],
      },
      {
        title: "Zero-proof",
        items: [
          { name: "Limonata Fresca", desc: "Housemade lemonade, mint, club", price: 14 },
          {
            name: "Grapefruit Spritz",
            desc: "Italian spritz, rosemary, basil, lemon soda",
            price: 15,
          },
          { name: "Basilico Smash", desc: "Chamomile, basil, lime, tonic", price: 16 },
          { name: "Luna Rossa", desc: "Beet, lemon, ginger beer", price: 18 },
          { name: "Il Fico", desc: "Fig, lime, mint", price: 17 },
          {
            name: "Vacanza",
            desc: "Pineapple, hibiscus, coconut, lime, honey, chili salt",
            price: 18,
          },
        ],
      },
      {
        title: "Vino & birra",
        note: "a few favorites — full list at the table",
        items: [
          {
            name: "Prosecco",
            desc: "Cavicchioli 1928 · Modena — glass 17 / bottle 64",
            price: 17,
          },
          { name: "Vermentino", desc: "Sella & Mosca La Cala · Sardinia", price: 19 },
          { name: "Chianti Rufina", desc: "Selvapiana · Tuscany", price: 20 },
          { name: "Lambrusco", desc: "Fiorini · Emilia-Romagna", price: 20 },
          {
            name: "Draft & bottled beer",
            desc: "Sixpoint, Peroni, Menabrea, Allagash and more",
            price: 9,
          },
        ],
      },
    ],
  },
];

export interface Cocktail {
  name: string;
  desc: string;
  price: number;
  img: string;
}

export const COCKTAILS: Cocktail[] = [
  {
    name: "Il Giardino",
    desc: "Vodka, elderflower, rosemary, basil, peach bitters",
    price: 21,
    img: "/images/garden-cocktail.png",
  },
  {
    name: "Spicy Marg",
    desc: "Tequila, amaretto, orange, Calabrian chilies",
    price: 21,
    img: "/images/spicy-marg.png",
  },
  {
    name: "Negroni Bianco",
    desc: "Gin, Carpano Bianco, Cocchi Americano, grapefruit",
    price: 21,
    img: "/images/negroni.png",
  },
  {
    name: "Cappuccino Martini",
    desc: "Espresso, Mr. Black, Irish cream, Ancho Reyes",
    price: 23,
    img: "/images/espresso-martini.png",
  },
  {
    name: "Limoncello Spritz",
    desc: "Housemade limoncello, prosecco, ginger honey",
    price: 19,
    img: "/images/spritz.png",
  },
  {
    name: "Paloma Italiana",
    desc: "Mezcal, tequila, Montenegro, grapefruit, chili salt",
    price: 22,
    img: "/images/paloma.png",
  },
];

export interface GalleryItem {
  img: string;
  caption: string;
  alt: string;
}

/* Featured plates — editorial gallery. Dish names & prices mirror the current
   public menu and are intentionally kept here as easily editable placeholders. */
export const GALLERY: GalleryItem[] = [
  {
    img: "/images/polpette.png",
    caption: "Polpette · $21",
    alt: "Plate of polpette meatballs with tomato sauce",
  },
  {
    img: "/images/burrata.png",
    caption: "Burrata · $20",
    alt: "Burrata with beets, pesto and pignoli",
  },
  {
    img: "/images/margherita.png",
    caption: "Margherita · $24",
    alt: "Blistered sourdough margherita pizza with basil",
  },
  {
    img: "/images/gnocchi.png",
    caption: "Gnocchi · $39",
    alt: "Gnocchi with lamb sugo, squash and scamorza",
  },
  {
    img: "/images/cacio.png",
    caption: "Cacio e Pepe · $29",
    alt: "Linguine cacio e pepe twirled with cracked pepper",
  },
  {
    img: "/images/veal.png",
    caption: "Veal Chop Milanese · $84",
    alt: "Veal chop milanese with burrata and wild greens",
  },
];

/* ---------- Featured-food stage (interactive) ---------- */

export type GarnishKind =
  | "basil"
  | "tomato"
  | "cheese"
  | "chili"
  | "lemon"
  | "olive";

export interface GarnishBit {
  kind: GarnishKind;
  /** position in % relative to the plate orbit box */
  x: number;
  y: number;
  /** size multiplier */
  s: number;
  /** rotation in degrees */
  r: number;
  /** the piece the serving fork lifts */
  lift?: boolean;
}

export interface FeaturedDish {
  id: string;
  name: string;
  desc: string;
  price: number;
  tag?: string;
  img: string;
  alt: string;
  /** accent color for controls, price chip, halo */
  accent: string;
  /** stage background color */
  bg: string;
  garnish: GarnishBit[];
}

export const FEATURED: FeaturedDish[] = [
  {
    id: "polpette",
    name: "Polpette",
    desc: "The meatballs that Beat Bobby Flay — soft, tomato-braised, unreasonably good.",
    price: 21,
    tag: "Beat Bobby Flay",
    img: "/images/polpette.png",
    alt: "Plate of polpette meatballs with tomato sauce",
    accent: "#e14b1f",
    bg: "#f8f1e3",
    garnish: [
      { kind: "basil", x: 12, y: 22, s: 1, r: -14, lift: true },
      { kind: "tomato", x: 84, y: 18, s: 0.9, r: 8 },
      { kind: "cheese", x: 88, y: 66, s: 0.85, r: -10 },
      { kind: "olive", x: 8, y: 70, s: 0.8, r: 14 },
    ],
  },
  {
    id: "margherita",
    name: "Margherita",
    desc: "Sourdough crust, fior di latte, San Marzano tomatoes, basil — sixty seconds of fire.",
    price: 24,
    img: "/images/margherita.png",
    alt: "Blistered sourdough margherita pizza with basil",
    accent: "#2e4b34",
    bg: "#f3e2cf",
    garnish: [
      { kind: "basil", x: 10, y: 30, s: 1.1, r: 18, lift: true },
      { kind: "tomato", x: 86, y: 24, s: 1, r: -8 },
      { kind: "olive", x: 90, y: 64, s: 0.85, r: -16 },
      { kind: "chili", x: 6, y: 68, s: 0.8, r: 24 },
    ],
  },
  {
    id: "gnocchi",
    name: "Gnocchi",
    desc: "Pillowy gnocchi, lamb sugo, roasted squash, melted scamorza.",
    price: 39,
    img: "/images/gnocchi.png",
    alt: "Gnocchi with lamb sugo, squash and scamorza",
    accent: "#ee7b30",
    bg: "#f6e5c3",
    garnish: [
      { kind: "cheese", x: 87, y: 20, s: 1, r: 12, lift: true },
      { kind: "basil", x: 10, y: 24, s: 0.95, r: -20 },
      { kind: "tomato", x: 6, y: 72, s: 0.8, r: 10 },
      { kind: "chili", x: 90, y: 70, s: 0.75, r: -24 },
    ],
  },
  {
    id: "cacio",
    name: "Cacio e Pepe",
    desc: "Linguine tossed with pecorino and a heavy hand of cracked pepper.",
    price: 29,
    img: "/images/cacio.png",
    alt: "Linguine cacio e pepe twirled with cracked pepper",
    accent: "#e8a33d",
    bg: "#efe6d4",
    garnish: [
      { kind: "cheese", x: 88, y: 26, s: 1.05, r: -14, lift: true },
      { kind: "olive", x: 8, y: 26, s: 0.9, r: 10 },
      { kind: "basil", x: 90, y: 68, s: 0.85, r: 16 },
      { kind: "chili", x: 12, y: 72, s: 0.75, r: -18 },
    ],
  },
  {
    id: "veal",
    name: "Veal Chop Milanese",
    desc: "16 oz, burrata, wild greens, preserved lemon aioli. Bring a friend.",
    price: 84,
    img: "/images/veal.png",
    alt: "Veal chop milanese with burrata and wild greens",
    accent: "#c23a12",
    bg: "#e7e9da",
    garnish: [
      { kind: "lemon", x: 12, y: 24, s: 1, r: -10, lift: true },
      { kind: "tomato", x: 87, y: 22, s: 0.85, r: 12 },
      { kind: "basil", x: 90, y: 68, s: 0.95, r: -16 },
      { kind: "cheese", x: 7, y: 70, s: 0.8, r: 8 },
    ],
  },
];

/* ---------- Made With Care — scroll-driven preparation story ---------- */

export interface CareStep {
  n: string;
  title: string;
  copy: string;
  img: string;
  alt: string;
}

export const CARE_STEPS: CareStep[] = [
  {
    n: "01",
    title: "Sourced with intention",
    copy: "Seasonal produce, small-batch staples, and bread from the block — chosen from people we know by name.",
    img: "/images/market-produce.png",
    alt: "Fresh Italian market produce on a wooden table",
  },
  {
    n: "02",
    title: "Rolled by hand",
    copy: "Egg dough kneaded while warm, rested, and cut the slow way. No shortcuts on the board.",
    img: "/images/pasta-dough.png",
    alt: "Hands kneading fresh egg pasta dough on a floured board",
  },
  {
    n: "03",
    title: "Fired in the oven",
    copy: "Sourdough crust meets live flame — blistered, smoky, gone in a minute.",
    img: "/images/oven.png",
    alt: "Pizzaiolo sliding a pizza into the flaming brick oven",
  },
  {
    n: "04",
    title: "Plated with care",
    copy: "Finished at the pass and set down the middle of the table. Family style, always.",
    img: "/images/chef.png",
    alt: "Chef plating fresh handmade tagliatelle",
  },
];
