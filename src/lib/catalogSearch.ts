import type { Dish } from "../types/dish";

const culinaryAliases = [
  { term: "chaufa", forms: [], misspellings: ["chaf", "chufa", "chafa"] },
  {
    term: "chijaukay",
    forms: ["chi jau kay"],
    misspellings: ["chifaukae", "chijaukai", "cijaukay", "chijaukey"],
  },
  { term: "tipakay", forms: ["ti pa kay"], misspellings: ["tipakai"] },
  { term: "kam lu", forms: ["kamlu"], misspellings: [] },
  { term: "wantán", forms: ["wan tan"], misspellings: [] },
  { term: "taufú", forms: ["tofu"], misspellings: ["taofu"] },
  { term: "limonkay", forms: ["limon kay"], misspellings: [] },
];

export function normalizeSearch(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const aliases = new Map<string, { term: string; correction: boolean }>(
  culinaryAliases.flatMap(({ term, forms, misspellings }) => [
    ...[term, ...forms].map(
      (form) => [normalizeSearch(form), { term, correction: false }] as const,
    ),
    ...misspellings.map(
      (form) => [normalizeSearch(form), { term, correction: true }] as const,
    ),
  ]),
);
const aliasPattern = new RegExp(
  `\\b(?:${[...aliases.keys()].sort((a, b) => b.length - a.length).join("|")})\\b`,
  "g",
);

function expandAliases(value: string) {
  let corrected = false;
  const display = normalizeSearch(value).replace(aliasPattern, (match) => {
    const alias = aliases.get(match);
    if (!alias) return match;
    corrected ||= alias.correction;
    return alias.term;
  });
  return { phrase: normalizeSearch(display), display, corrected };
}

interface SearchField {
  value: string;
  words: string[];
}

function indexField(value: string): SearchField {
  const phrase = expandAliases(value).phrase;
  return { value: phrase, words: phrase.split(" ") };
}

export function createCatalogSearch(dishes: readonly Dish[]) {
  const entries = dishes.map((dish) => ({
    dish,
    name: indexField(dish.name),
    code: normalizeSearch(dish.code ?? ""),
    details: [
      ...(dish.included ?? []),
      ...dish.ingredients,
      ...(dish.section === "familiares"
        ? (dish.choiceGroups ?? []).flatMap((group) => group.options.map((option) => option.label))
        : []),
    ].map(indexField),
  }));
  const vocabulary = new Set(
    entries.flatMap(({ name, details }) =>
      [name, ...details].flatMap(({ words }) =>
        words.filter((word) => /^[a-z]{4,}$/.test(word)),
      ),
    ),
  );

  function match(phrase: string): Dish[] {
    const words = phrase.split(" ");
    const scoreField = (field: SearchField) => {
      if (field.value === phrase) return 4;
      if (field.value.startsWith(phrase)) return 3;
      if (field.value.includes(` ${phrase}`)) return 2;
      if (
        words.every((word) => field.words.some((part) => part.startsWith(word)))
      ) return 1;
      return 0;
    };
    return entries
      .map(({ dish, name, code, details }) => {
        const score = scoreField(name);
        const ranking = code === phrase
          ? 10
          : score ? 5 + score : Math.max(0, ...details.map(scoreField));
        return { dish, ranking };
      })
      .filter(({ ranking }) => ranking > 0)
      .sort((a, b) => b.ranking - a.ranking)
      .map(({ dish }) => dish);
  }

  return (query: string): { matches: Dish[]; suggestion?: string } => {
    const { phrase, display, corrected } = expandAliases(query);
    if (!phrase) return { matches: [...dishes] };
    const direct = match(phrase);
    if (direct.length) {
      return { matches: direct, suggestion: corrected ? display : undefined };
    }

    const words = phrase.split(" ");
    let changed = false;
    const repaired = words.map((word) => {
      if (!/^[a-z]{4,}$/.test(word) || vocabulary.has(word)) return word;
      const replacement = closestWord(word, vocabulary);
      changed ||= replacement !== word;
      return replacement;
    });
    if (!changed) return { matches: [] };
    const matches = match(repaired.join(" "));
    const suggestion = matches.length ? expandAliases(repaired.join(" ")).display : undefined;
    return { matches, suggestion };
  };
}

function closestWord(word: string, vocabulary: ReadonlySet<string>) {
  let distance = word.length < 7 ? 1 : 2;
  let best = word;
  let ambiguous = false;
  for (const candidate of vocabulary) {
    if (Math.abs(candidate.length - word.length) > distance) continue;
    const next = spellingDistance(word, candidate);
    if (next > distance) continue;
    ambiguous = best !== word && next === distance;
    if (!ambiguous) best = candidate;
    distance = next;
  }
  return ambiguous ? word : best;
}

function spellingDistance(source: string, target: string) {
  let previous = Array.from({ length: target.length + 1 }, (_, index) => index);
  let beforePrevious = previous;
  for (let i = 1; i <= source.length; i++) {
    const current = [i];
    for (let j = 1; j <= target.length; j++) {
      current[j] = Math.min(
        previous[j] + 1,
        current[j - 1] + 1,
        previous[j - 1] + (source[i - 1] === target[j - 1] ? 0 : 1),
      );
      if (
        i > 1 &&
        j > 1 &&
        source[i - 1] === target[j - 2] &&
        source[i - 2] === target[j - 1]
      ) {
        current[j] = Math.min(current[j], beforePrevious[j - 2] + 1);
      }
    }
    beforePrevious = previous;
    previous = current;
  }
  return previous[target.length];
}
