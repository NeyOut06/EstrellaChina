import type { Dish } from "../types/dish";

const familyBase = {
  section: "familiares" as const,
  category: "familiares" as const,
  image: "/images/referencia-familiares.webp",
  imageIsReference: true,
  ingredients: [],
  flavors: [],
  spice: 0 as const,
  pricingNote: "Precio con Tarjeta Dcto. Estrella China.",
};

function entry(options: { id: string; label: string }[]) {
  return {
    id: "entrada",
    label: "Elige tu entrada",
    required: true,
    options: options.map((option) => ({ ...option, priceDelta: 0 })),
  };
}

const friedWonton = { id: "wantan-frito", label: "Wantán frito" };

/** Family menus transcribed from the restaurant's supplied menu photographs. */
export const familyDishes: Dish[] = [
  {
    ...familyBase,
    id: "familia-3-a",
    code: "3A",
    name: "Menú familiar 3A",
    people: 3,
    price: 90,
    description: "Para 3 personas. Tres platos y una entrada a elección.",
    included: [
      "Pollo chi jau kay",
      "Chancho con piña (dulce)",
      "Arroz chaufa con pollo",
    ],
    choiceGroups: [
      entry([{ id: "sopa-siu-kao", label: "Sopa siu kao" }, friedWonton]),
    ],
  },
  {
    ...familyBase,
    id: "familia-3-b",
    code: "3B",
    name: "Menú familiar 3B",
    people: 3,
    price: 90,
    description: "Para 3 personas. Tres platos y una entrada a elección.",
    included: [
      "Tallarín con pollo",
      "Pollo con tamarindo",
      "Arroz chaufa con pollo",
    ],
    choiceGroups: [
      entry([{ id: "sopa-wantan", label: "Sopa wantán" }, friedWonton]),
    ],
  },
  {
    ...familyBase,
    id: "familia-4-a",
    code: "4A",
    name: "Menú familiar 4A",
    people: 4,
    price: 120,
    description: "Para 4 personas. Elige la entrada y uno de los platos.",
    included: ["Pollo enrollado", "Pollo con tausi", "Arroz chaufa con Sam Si"],
    choiceGroups: [
      entry([
        { id: "siu-may-docena", label: "1 docena de siu may" },
        friedWonton,
      ]),
      {
        id: "plato-principal",
        label: "Elige tu plato",
        required: true,
        options: [
          {
            id: "pollo-cinco-sabores",
            label: "Pollo cinco sabores (dulce)",
            priceDelta: 0,
          },
          {
            id: "chancho-tamarindo",
            label: "Chancho con tamarindo",
            priceDelta: 0,
          },
        ],
      },
    ],
  },
  {
    ...familyBase,
    id: "familia-4-b",
    code: "4B",
    name: "Menú familiar 4B",
    people: 4,
    price: 120,
    description: "Para 4 personas. Cinco preparaciones para compartir.",
    included: [
      "Wantán frito",
      "Pollo con champiñón",
      "Pollo con piña",
      "Tallarín con pollo en trozo",
      "Arroz chaufa con Sam Si",
    ],
  },
  {
    ...familyBase,
    id: "familia-5-b",
    code: "5B",
    name: "Menú familiar 5B",
    people: 5,
    price: 165,
    description: "Para 5 personas. Cuatro platos y una entrada a elección.",
    included: [
      "Pollo enrollado con verdura",
      "Taypa especial en nido Hong Kong",
      "Pollo limón kay",
      "Arroz chaufa especial",
    ],
    choiceGroups: [
      entry([
        { id: "sopa-suy-kao-sopera", label: "Sopa suy kao (sopera)" },
        friedWonton,
      ]),
    ],
  },
  {
    ...familyBase,
    id: "familia-6-b",
    code: "6B",
    name: "Menú familiar 6B",
    people: 6,
    price: 190,
    description: "Para 6 personas. Cinco platos y una entrada a elección.",
    included: [
      "Chancho con piña (dulce)",
      "Taypa especial en nido Hong Kong",
      "Carne de res a la plancha",
      "Pollo chi jau kay",
      "Arroz chaufa con pollo",
    ],
    choiceGroups: [
      entry([
        { id: "sopa-wantan-especial", label: "Sopa wantán especial" },
        friedWonton,
      ]),
    ],
  },
  {
    ...familyBase,
    id: "familia-10-a",
    code: "10A",
    name: "Menú familiar 10A",
    people: 10,
    price: 250,
    description: "Para 10 personas. Elige la entrada y uno de los platos.",
    included: [
      "Pollo fruta",
      "Tallarín saltado con pollo en trozo y salsa de ostión",
      "Chancho asado saltado con frejolito",
      "Enrollado con verduras",
      "Chaufa de pollo familiar",
    ],
    choiceGroups: [
      entry([
        { id: "sopa-wantan-pollo", label: "Sopa wantán de pollo" },
        friedWonton,
      ]),
      {
        id: "plato-principal",
        label: "Elige tu plato",
        required: true,
        options: [
          { id: "kentoukay", label: "Kentoukay", priceDelta: 0 },
          { id: "chi-jau-kay", label: "Chi jau kay", priceDelta: 0 },
        ],
      },
    ],
  },
  {
    ...familyBase,
    id: "familia-10-b",
    code: "10B",
    name: "Menú familiar 10B",
    people: 10,
    price: 320,
    description: "Para 10 personas. Seis platos y una entrada a elección.",
    included: [
      "Kam lú wantán",
      "Langostino con tausi",
      "Enrollado con verduras",
      "Pollo al limón",
      "Chi jau kay",
      "Arroz chaufa con pollo",
    ],
    choiceGroups: [
      entry([
        {
          id: "sopa-wantan-especial-familiar",
          label: "Sopa wantán especial familiar",
        },
        {
          id: "tallarin-chancho-familiar",
          label: "Tallarín con chancho familiar",
        },
        friedWonton,
      ]),
    ],
  },
  {
    ...familyBase,
    id: "familia-10-c",
    code: "10C",
    name: "Menú familiar 10C",
    people: 10,
    price: 330,
    description: "Para 10 personas. Seis platos y una entrada a elección.",
    included: [
      "Pato asado con ajonjolí (grande)",
      "Chancho asado con verduras (grande)",
      "Enrollado con verdura",
      "Kam lú wantán (grande)",
      "Pollo chi jau kay",
      "Arroz chaufa Sam Si especial",
    ],
    choiceGroups: [
      entry([
        {
          id: "sopa-wantan-especial-familiar",
          label: "Sopa wantán especial familiar",
        },
        {
          id: "tallarin-pollo-familiar",
          label: "Tallarín con pollo familiar",
        },
        friedWonton,
      ]),
    ],
  },
  {
    ...familyBase,
    id: "familia-10-d",
    code: "10D",
    name: "Menú familiar 10D",
    people: 10,
    price: 420,
    description:
      "Para 10 personas. Seis preparaciones y una entrada a elección.",
    included: [
      "10 uñas de cangrejo",
      "Kon pao de pollo (grande)",
      "Pato cinco sabores",
      "Pollo a la plancha",
      "Enrollado de langostino Fu Fa (grande)",
      "10 arroces chaufa especiales",
    ],
    choiceGroups: [
      entry([
        {
          id: "sopa-wantan-especial-familiar",
          label: "Sopa wantán especial familiar",
        },
        {
          id: "tallarin-pollo-trozos-familiar",
          label: "Tallarín con pollo en trozos familiar",
        },
        friedWonton,
      ]),
    ],
  },
];
