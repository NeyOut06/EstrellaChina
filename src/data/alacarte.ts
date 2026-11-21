import type { Dish } from "../types/dish";
import { categoryReferenceImages } from "./referenceImages";

/** Carta transcrita de las fotografías suministradas por el restaurante. */
type Details = Partial<
  Omit<Dish, "id" | "name" | "price" | "category" | "section">
>;
type Groups = NonNullable<Dish["choiceGroups"]>;

const photos: Record<string, string> = {
  "wantan-frito": "/images/wantan-frito.webp",
  "sopa-wantan": "/images/sopa-wantan.webp",
  "kam-lu-wantan": "/images/kam-lu-wantan.webp",
  "pollo-cinco-sabores": "/images/pollo-cinco-sabores.webp",
  "pollo-chi-jau-kay": "/images/pollo-chijaukay.webp",
  "tallarin-pollo": "/images/tallarin-saltado.webp",
  "chaufa-pollo": "/images/chaufa-pollo-closeup.webp",
  "chaufa-carne": "/images/chaufa-carne.webp",
  "chaufa-san-si": "/images/chaufa-especial.webp",
  "aeropuerto-pollo": "/images/aeropuerto.webp",
  "combinado-chi-jau-kay": "/images/combinado.webp",
};

function dish(
  category: Dish["category"],
  id: string,
  name: string,
  price: number,
  details: Details = {},
): Dish {
  return {
    id: `carta-${id}`,
    section: "carta",
    name,
    price,
    category,
    description: "Plato a la carta.",
    image: photos[id] ?? categoryReferenceImages[category],
    imageIsReference: !photos[id],
    ingredients: [],
    flavors: [],
    spice: 0,
    ...details,
  };
}

function portions(personal: number, familiar: number): Groups {
  return [
    {
      id: "porcion",
      label: "Elige la porción",
      required: true,
      options: [
        { id: "personal", label: "Personal", priceDelta: 0 },
        { id: "familiar", label: "Familiar", priceDelta: familiar - personal },
      ],
    },
  ];
}

function sized(
  category: Dish["category"],
  id: string,
  name: string,
  personal: number,
  familiar: number,
  details: Details = {},
): Dish {
  return dish(category, id, name, personal, {
    ...details,
    description: "Porción personal o familiar, a elección.",
    choiceGroups: [
      ...portions(personal, familiar),
      ...(details.choiceGroups ?? []),
    ],
  });
}

const sweet: Details = { badges: ["Dulce"] };
const protein: Groups = [
  {
    id: "proteina",
    label: "Elige la proteína",
    required: true,
    options: [
      { id: "res", label: "Carne de res", priceDelta: 0 },
      { id: "pollo", label: "Pollo", priceDelta: 0 },
    ],
  },
];
const noodleOptions: Groups = [
  {
    id: "preparacion",
    label: "Preparación del tallarín",
    required: false,
    options: [
      { id: "saltado", label: "Tallarín saltado", priceDelta: 0 },
      { id: "crocante", label: "Tallarín crocante", priceDelta: 2 },
    ],
  },
  {
    id: "extra-champinon",
    label: "Porción de champiñón",
    required: false,
    options: [
      { id: "sin-extra", label: "Sin extra", priceDelta: 0 },
      { id: "agregar", label: "Agregar champiñón", priceDelta: 5 },
    ],
  },
  {
    id: "extra-codorniz",
    label: "Porción de huevo de codorniz",
    required: false,
    options: [
      { id: "sin-extra", label: "Sin extra", priceDelta: 0 },
      { id: "agregar", label: "Agregar huevo de codorniz", priceDelta: 4 },
    ],
  },
  {
    id: "extra-wand-yi",
    label: "Porción de Wand Yi",
    required: false,
    options: [
      { id: "sin-extra", label: "Sin extra", priceDelta: 0 },
      { id: "agregar", label: "Agregar Wand Yi", priceDelta: 8 },
    ],
  },
];

export const alacarteDishes: Dish[] = [
  // Bocaditos · fotografía 3.
  dish("entradas", "piqueo-bocaditos", "Piqueo de la casa en bocaditos", 65),
  dish("entradas", "jao-kao", "Jao Kao", 23, { description: "Media docena." }),
  dish("entradas", "siu-may", "Siu May", 15, { description: "Media docena." }),
  dish("entradas", "suy-kao-frito", "Suy Kao frito", 15, {
    description: "Media docena.",
  }),
  dish("entradas", "wantan-frito", "Wantán frito", 7, {
    description: "Media docena o docena, a elección.",
    choiceGroups: [
      {
        id: "porcion",
        label: "Elige la cantidad",
        required: true,
        options: [
          { id: "media-docena", label: "Media docena", priceDelta: 0 },
          { id: "docena", label: "Docena", priceDelta: 6 },
        ],
      },
    ],
  }),
  dish("entradas", "enrollado-primavera", "Enrollado primavera", 18, {
    description: "4 unidades.",
  }),
  dish("entradas", "alitas-pollo-frito", "Alitas de pollo frito", 15, {
    description: "4 unidades.",
  }),
  dish("entradas", "piernitas-rellenas", "Piernitas rellenas", 17, {
    description: "4 unidades.",
  }),
  dish("entradas", "enrollado-fu-fa", "Enrollado Fu Fa", 22, {
    description: "4 unidades.",
  }),
  dish("entradas", "una-cangrejo", "Uña de cangrejo", 22),
  dish("entradas", "nabo-encurtido", "Nabo encurtido", 8, {
    description: "Media porción o porción completa, a elección.",
    choiceGroups: [
      {
        id: "porcion",
        label: "Elige la porción",
        required: true,
        options: [
          { id: "media", label: "Media porción", priceDelta: 0 },
          { id: "completa", label: "Porción completa", priceDelta: 7 },
        ],
      },
    ],
  }),

  // Sopas · fotografía 3. Cada precio familiar corresponde a su propia receta.
  sized("sopas", "sopa-suy-kao-especial", "Sopa Suy Kao especial", 28, 58),
  sized("sopas", "sopa-suy-kao", "Sopa Suy Kao", 18, 50),
  sized("sopas", "sopa-wantan-cantones", "Sopa wantán cantonés", 20, 55),
  sized("sopas", "sopa-wantan-especial", "Sopa wantán especial", 18, 50),
  sized("sopas", "sopa-wantan", "Sopa wantán", 15, 43, {
    notes: "La carta identifica esta presentación como tazas.",
  }),
  sized("sopas", "sopa-pato", "Sopa de pato", 23, 65),
  sized("sopas", "sopa-pollo", "Sopa de pollo", 15, 43),
  sized(
    "sopas",
    "sopa-pollo-esparragos",
    "Sopa de pollo con espárragos",
    18,
    55,
  ),
  sized("sopas", "sopa-pac-pow", "Sopa Pac Pow", 20, 63),
  sized("sopas", "sopa-fuchifu", "Sopa Fuchifu", 16, 53),
  sized("sopas", "sopa-casa", "Sopa de la casa", 18, 50),
  sized("sopas", "sopa-woming-res", "Sopa Woming con carne de res", 18, 50),
  sized("sopas", "sopa-sa-ho-fan", "Sopa Sa Ho Fan", 20, 55, {
    choiceGroups: protein,
  }),
  sized("sopas", "sopa-may-fan", "Sopa May Fan", 20, 55, {
    choiceGroups: protein,
  }),
  sized("sopas", "sustancia-pollo-kion", "Sustancia de pollo con kion", 15, 42),
  sized(
    "sopas",
    "sustancia-pollo-fideo",
    "Sustancia de pollo con fideo chino",
    18,
    50,
  ),

  // Platos especiales · fotografía 4.
  dish(
    "especiales",
    "piqueo-triple-bbq",
    "Piqueo de la casa · Triple en BBQ",
    72,
  ),
  dish("especiales", "plato-casa-estrella", "Plato de la casa Estrella", 48),
  dish("especiales", "pollo-taypa", "Pollo Taypa", 42),
  dish("especiales", "kam-lu-wantan", "Kam Lu Wantán", 38, sweet),
  dish("especiales", "kentou-kay", "Kentou Kay", 37),
  dish("especiales", "pollo-felicidad", "Pollo Felicidad", 37),
  dish(
    "especiales",
    "pollo-fun-kin-chong-long",
    "Pollo Fun Kin Chong Long",
    38,
  ),
  dish("especiales", "pollo-limon-kay", "Pollo Limón Kay", 35),
  dish("especiales", "pollo-lun-fun-chan-fa", "Pollo Lun Fun Chan Fa", 36),
  dish(
    "especiales",
    "pollo-relleno-almendras",
    "Pollo relleno con almendras",
    40,
  ),
  dish(
    "especiales",
    "pollo-enrollado-verduras",
    "Pollo enrollado con verduras",
    30,
  ),
  dish(
    "especiales",
    "pollo-enrollado-verduras-salsa-blanca",
    "Pollo enrollado con verduras y salsa blanca",
    32,
  ),
  dish(
    "especiales",
    "pollo-enrollado-salchicha-china",
    "Pollo enrollado con salchicha china",
    48,
  ),
  dish(
    "especiales",
    "pollo-enrollado-especial",
    "Pollo enrollado especial",
    32,
  ),
  dish(
    "especiales",
    "pollo-saltado-esparragos",
    "Pollo saltado con espárragos",
    35,
  ),
  dish("especiales", "pollo-sam-si-especial", "Pollo Sam Si especial", 38),
  dish("especiales", "taufu-relleno-vapor", "Taufú relleno al vapor", 35),
  dish("especiales", "res-verduras", "Carne de res saltada con verdura", 33),
  dish(
    "especiales",
    "res-champinon-wanyi",
    "Carne de res con champiñón y Wanyi",
    45,
  ),
  dish(
    "especiales",
    "mango-langostino-almendras",
    "Mango saltado con langostino y almendras",
    45,
  ),
  dish(
    "especiales",
    "pollo-enrollado-esparragos",
    "Pollo enrollado con espárragos",
    35,
  ),

  // Pato asado · fotografía 5.
  dish("pato", "pato-pekines-mitad", "Pato pekinés", 65, {
    description: "Medio pato.",
  }),
  dish("pato", "pato-ajo", "Pato asado sin hueso al ajo", 42),
  dish("pato", "pato-champinon", "Pato asado sin hueso con champiñón", 45),
  dish("pato", "pato-pina", "Pato asado sin hueso con piña", 38, sweet),
  dish(
    "pato",
    "pato-tamarindo",
    "Pato asado sin hueso con tamarindo",
    38,
    sweet,
  ),
  dish("pato", "pato-ajonjoli", "Pato asado sin hueso con ajonjolí", 45, sweet),
  dish("pato", "pato-verdura", "Pato asado sin hueso con verdura", 38),
  dish("pato", "pato-fideo-chino", "Pato asado sin hueso con fideo chino", 45),
  dish("pato", "pato-ostion", "Pato asado sin hueso con ostión", 38),
  dish("pato", "pato-almendras", "Pato asado sin hueso con almendras", 50),
  dish(
    "pato",
    "pato-nabo-encurtido",
    "Pato asado sin hueso con nabo encurtido",
    42,
  ),
  dish("pato", "pato-solo", "Pato asado sin hueso solo", 38),
  dish("pato", "pato-limon-ap", "Pato asado sin hueso Limón Ap", 65),
  dish("pato", "pato-naranja", "Pato asado sin hueso a la naranja", 65),

  // Chancho asado · fotografía 6.
  dish("chancho", "chancho-frejolito", "Chancho asado con frejolito chino", 32),
  dish("chancho", "chancho-fideo-chino", "Chancho asado con fideo chino", 35),
  dish("chancho", "chancho-chap-suy", "Chancho Chap Suy", 30),
  dish("chancho", "chancho-ajo", "Chancho asado al ajo", 32),
  dish("chancho", "costilla-chancho", "Costilla de chancho asado", 38),
  dish(
    "chancho",
    "tocino-chancho-frejolito",
    "Tocino de chancho saltado con frejolito",
    38,
  ),
  dish("chancho", "chancho-verduras", "Chancho con verduras", 32),
  dish("chancho", "chancho-cruyor", "Chancho cruyor", 42, {
    notes: "Nombre transcrito tal como aparece en la carta.",
  }),
  dish("chancho", "chancho-curry", "Chancho con curry", 42),
  dish("chancho", "chancho-solo", "Chancho asado solo", 32),
  dish("chancho", "chancho-pina", "Chancho asado con piña", 32, sweet),
  dish(
    "chancho",
    "chancho-tamarindo",
    "Chancho asado con tamarindo",
    32,
    sweet,
  ),
  dish(
    "chancho",
    "chancho-cinco-sabores",
    "Chancho asado con cinco sabores",
    35,
    sweet,
  ),
  dish("chancho", "chancho-ajonjoli", "Chancho asado con ajonjolí", 32, sweet),
  dish("chancho", "chancho-nabo", "Chancho asado con nabo", 32),

  // Langostino · fotografía 7.
  dish("langostinos", "langostino-batido-frito", "Langostino batido frito", 48),
  dish(
    "langostinos",
    "bolitas-langostino",
    "Bolitas de langostino saltadas con verduras",
    48,
  ),
  dish(
    "langostinos",
    "langostino-ostion",
    "Langostino saltado con salsa de ostión",
    38,
  ),
  dish(
    "langostinos",
    "langostino-champinon",
    "Langostino saltado con champiñón",
    40,
  ),
  dish(
    "langostinos",
    "langostino-tamarindo",
    "Langostino saltado con salsa tamarindo",
    38,
    sweet,
  ),
  dish(
    "langostinos",
    "langostino-pina",
    "Langostino saltado con piña",
    38,
    sweet,
  ),
  dish(
    "langostinos",
    "langostino-almendras",
    "Langostino saltado con almendras",
    52,
  ),
  dish(
    "langostinos",
    "langostino-fideo-chino",
    "Langostino saltado con fideo chino",
    42,
  ),
  dish(
    "langostinos",
    "langostino-verdura",
    "Langostino saltado con verdura",
    38,
  ),
  dish("langostinos", "langostino-arrebozado", "Langostino arrebozado", 40),
  dish(
    "langostinos",
    "langostino-salsa-blanca",
    "Langostino arrebozado con salsa blanca",
    45,
  ),
  dish("langostinos", "langostino-tausi", "Langostino saltado con tausí", 38),

  // Pescado · fotografía 8.
  dish("pescados", "pescado-vapor", "Pescado sin espina al vapor", 32),
  dish(
    "pescados",
    "pescado-vapor-verduras",
    "Pescado al vapor con verduras",
    37,
  ),
  dish("pescados", "pescado-verduras", "Pescado sin espina con verduras", 32),
  dish(
    "pescados",
    "pescado-cinco-sabores",
    "Pescado sin espina cinco sabores",
    37,
    sweet,
  ),
  dish("pescados", "pescado-mensi", "Pescado sin espina con mensi", 32),
  dish("pescados", "chicharron-pescado", "Chicharrón de pescado", 32),

  // Pollos · fotografía 9.
  dish("pollos", "pollo-vapor-hongo", "Pollo sin hueso al vapor con hongo", 40),
  dish("pollos", "pollo-vapor", "Pollo sin hueso al vapor", 35),
  dish(
    "pollos",
    "pollo-almendras",
    "Pollo sin hueso saltado con almendras",
    42,
  ),
  dish("pollos", "pollo-tausi", "Pollo sin hueso con salsa tausí", 30),
  dish("pollos", "pollo-tamarindo", "Pollo sin hueso con tamarindo", 30, sweet),
  dish("pollos", "pollo-pina", "Pollo sin hueso con piña", 30, sweet),
  dish(
    "pollos",
    "pollo-chap-suey",
    "Pollo sin hueso saltado con Chap Suey",
    30,
  ),
  dish("pollos", "pollo-fideo-chino", "Pollo sin hueso con fideo chino", 35),
  dish(
    "pollos",
    "pollo-ostion",
    "Pollo sin hueso saltado con salsa ostión",
    30,
  ),
  dish("pollos", "pollo-verduras", "Pollo sin hueso saltado con verduras", 30),
  dish("pollos", "chicharron-pollo", "Chicharrón de pollo sin hueso", 30),
  dish("pollos", "pollo-naranja", "Pollo a la naranja", 35),
  dish("pollos", "pollo-cinco-sabores", "Pollo cinco sabores", 35),
  dish("pollos", "pollo-ajo", "Pollo sin hueso al ajo", 35),
  dish("pollos", "pollo-chi-jau-kay", "Pollo Chi Jau Kay", 30),
  dish("pollos", "pollo-frutas", "Pollo con frutas", 35, sweet),
  dish("pollos", "pollo-ajonjoli", "Pollo con ajonjolí", 35, sweet),
  dish("pollos", "pollo-dos-hongos", "Pollo con dos tipos de hongos", 43),
  dish("pollos", "pollo-curry", "Pollo sin hueso con curry", 30),
  dish("pollos", "pollo-ti-pa-kay", "Pollo sin hueso Ti Pa Kay", 30, sweet),
  dish("pollos", "pollo-durazno", "Pollo con durazno", 35),

  // Platos de plancha · fotografía 10.
  dish(
    "plancha",
    "plancha-langostino-tausi",
    "Langostino con tausí a la plancha",
    45,
  ),
  dish("plancha", "plancha-res", "Carne de res a la plancha", 40),
  dish("plancha", "plancha-pollo", "Pollo a la plancha", 38),
  dish("plancha", "plancha-mixto", "Mixto a la plancha", 50),
  dish("plancha", "plancha-kay-ten", "Kay Ten a la plancha", 42),

  // Tortillas · fotografía 11.
  dish("tortillas", "tortilla-langostino", "Tortilla con langostino", 32),
  dish("tortillas", "tortilla-pato", "Tortilla con pato asado", 30),
  dish("tortillas", "tortilla-chancho", "Tortilla con chancho asado", 22),
  dish("tortillas", "tortilla-pollo", "Tortilla con pollo", 22),
  dish("tortillas", "tortilla-verdura", "Tortilla con verdura", 18),
  dish(
    "tortillas",
    "tortilla-pollo-champinon",
    "Tortilla con pollo y champiñón",
    24,
  ),
  dish(
    "tortillas",
    "tortilla-chancho-champinon",
    "Tortilla con chancho asado y champiñón",
    24,
  ),
  dish(
    "tortillas",
    "tortilla-langostino-champinon",
    "Tortilla con langostino y champiñón",
    34,
  ),
  dish(
    "tortillas",
    "tortilla-pato-champinon",
    "Tortilla con pato asado y champiñón",
    32,
  ),

  // Comida vegetariana · fotografía 11. Se respeta la categoría impresa, sin afirmar alérgenos.
  dish(
    "vegetariana",
    "hongo-chino-verduras",
    "Hongo chino saltado con verduras",
    32,
  ),
  dish(
    "vegetariana",
    "verdura-champinon-wand-yi",
    "Verdura con champiñón y Wand Yi",
    30,
  ),
  dish("vegetariana", "verdura-ostion", "Verdura con salsa de ostión", 15),
  dish("vegetariana", "taufu-verdura", "Taufú con verdura", 20),
  dish("vegetariana", "taufu-mensi", "Taufú con mensi", 20),
  dish("vegetariana", "tallarin-verdura", "Tallarín con verdura", 17),
  dish(
    "vegetariana",
    "tallarin-tausi-verdura",
    "Tallarín con tausí y verdura",
    17,
  ),

  // Tallarines · fotografía 12. Extras y preparación se cobran solo al elegirlos.
  dish("tallarines", "tallarin-tay-pa", "Tallarín saltado Tay Pa", 48, {
    choiceGroups: noodleOptions,
  }),
  dish(
    "tallarines",
    "tallarin-chancho",
    "Tallarín saltado con chancho asado",
    31,
    { choiceGroups: noodleOptions },
  ),
  dish("tallarines", "tallarin-pollo", "Tallarín saltado con pollo", 30, {
    choiceGroups: noodleOptions,
  }),
  dish(
    "tallarines",
    "tallarin-pollo-hongos",
    "Tallarín saltado con pollo en trozos y dos tipos de hongos",
    45,
    { choiceGroups: noodleOptions },
  ),
  dish(
    "tallarines",
    "tallarin-pollo-ostion",
    "Tallarín saltado con pollo en trozos y salsa ostión",
    30,
    { choiceGroups: noodleOptions },
  ),
  dish("tallarines", "tallarin-pato", "Tallarín saltado con pato asado", 40, {
    choiceGroups: noodleOptions,
  }),
  dish(
    "tallarines",
    "tallarin-langostino",
    "Tallarín saltado con langostino",
    40,
    { choiceGroups: noodleOptions },
  ),
  dish("tallarines", "tallarin-res", "Tallarín saltado con carne de res", 35, {
    choiceGroups: noodleOptions,
  }),
  dish("tallarines", "tallarin-sam-si", "Tallarín saltado Sam Si", 38, {
    choiceGroups: noodleOptions,
  }),

  // Combinados especiales · fotografía 13.
  dish(
    "combinados",
    "combinado-chi-jau-kay",
    "Chaufa con pollo y Chi Jau Kay",
    28,
  ),
  dish("combinados", "combinado-tipakay", "Chaufa con pollo y Tipakay", 28),
  dish(
    "combinados",
    "combinado-lomo-carne",
    "Chaufa con pollo y lomo de carne",
    30,
  ),
  dish(
    "combinados",
    "combinado-lomo-pollo",
    "Chaufa con pollo y lomo de pollo",
    28,
  ),
  dish(
    "combinados",
    "combinado-costilla",
    "Chaufa con pollo y costilla de chancho asada",
    30,
  ),
  dish(
    "combinados",
    "combinado-pollo-fruta",
    "Chaufa con pollo y pollo fruta",
    32,
  ),
  dish(
    "combinados",
    "combinado-tallarin-pollo",
    "Chaufa con pollo y tallarín de pollo",
    28,
  ),
  dish(
    "combinados",
    "combinado-especial",
    "Chaufa especial y tallarín especial",
    38,
  ),
  dish("combinados", "combinado-bicolor", "Plato especial bicolor", 32),

  // Arroz chaufa · fotografía 14. Correspondencias de las últimas filas confirmadas por el usuario.
  sized(
    "chaufas",
    "chaufa-san-si-champinon",
    "Arroz chaufa con San Si especial y champiñón",
    20,
    55,
  ),
  sized(
    "chaufas",
    "chaufa-san-si",
    "Arroz chaufa con San Si especial",
    16.5,
    46,
  ),
  sized("chaufas", "chaufa-langostino", "Arroz chaufa con langostino", 18, 55),
  sized("chaufas", "chaufa-pato", "Arroz chaufa con pato asado", 17, 50),
  sized("chaufas", "chaufa-pollo", "Arroz chaufa con pollo", 13.5, 39),
  sized("chaufas", "chaufa-chancho", "Arroz chaufa con chancho asado", 14, 40),
  sized(
    "chaufas",
    "chaufa-pollo-champinon",
    "Arroz chaufa con pollo y champiñón",
    17,
    46,
  ),
  sized("chaufas", "chaufa-carne", "Arroz chaufa con carne de res", 15, 45),
  sized("chaufas", "chaufa-champinon", "Arroz chaufa con champiñón", 15, 45),
  sized("aeropuerto", "aeropuerto-pollo", "Aeropuerto con pollo", 24, 43),
  sized(
    "aeropuerto",
    "aeropuerto-san-si",
    "Aeropuerto con San Si especial",
    35,
    60,
  ),
  sized("chaufas", "arroz-blanco", "Arroz blanco", 5, 20),
];
