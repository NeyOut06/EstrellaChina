import assert from "node:assert/strict";
import test from "node:test";
import { alacarteDishes } from "../src/data/alacarte.ts";
import { familyDishes } from "../src/data/family.ts";
import { personalDishes } from "../src/data/personal.ts";
import { dishFlavorLabels, withConfirmedTastes } from "../src/data/dishFlavors.ts";
import { createCatalogSearch } from "../src/lib/catalogSearch.ts";

const dishes = [...personalDishes, ...alacarteDishes, ...familyDishes];
const search = createCatalogSearch(dishes);

test("exact names and codes rank above partial names and combo contents", () => {
  assert.equal(search("03").matches[0]?.id, "menu-03");
  const { matches, suggestion } = search("Chaufa con pollo");
  assert.equal(matches[0]?.id, "menu-49");
  assert.ok(matches.some(({ section }) => section === "carta"));
  assert.ok(matches.some(({ section }) => section === "familiares"));
  assert.equal(suggestion, undefined);
  assert.equal(search("  TALLARÍN -- SALTADO   ").matches[0]?.id.startsWith("carta-tallarin-"), true);
  assert.equal(search("tallarin").suggestion, undefined);
  assert.ok(search("chauf").matches.some(({ category }) => category === "chaufas"));
});

test("culinary spelling variants find products without changing their official names", () => {
  for (const input of ["chaf", "chufa", "chafa"]) {
    const { matches, suggestion } = search(input);
    assert.equal(suggestion, "chaufa", input);
    assert.match(matches[0]?.name ?? "", /chaufa/i, input);
  }
  for (const input of ["chifaukae", "chijaukai", "cijaukay", "chijaukey"]) {
    const { matches, suggestion } = search(input);
    assert.equal(suggestion, "chijaukay", input);
    assert.equal(matches[0]?.name, "Pollo chijaukay", input);
    assert.ok(matches.some(({ name }) => name === "Pollo Chi Jau Kay"), input);
  }
  const aliases = {
    "chi jau kay": "menu-02",
    "pollo ti-pa kay": "menu-05",
    tipakai: "menu-05",
    kamlu: "menu-16",
    "kam lu wantan": "menu-16",
    wantan: "carta-wantan-frito",
    "wan tan": "carta-wantan-frito",
    tofu: "menu-17",
    taofu: "menu-17",
  };
  for (const [input, id] of Object.entries(aliases)) {
    assert.ok(search(input).matches.some((dish) => dish.id === id), input);
  }
});

test("a transposed spelling can be corrected while noise and short queries are left alone", () => {
  const typo = search("langotsino");
  assert.equal(typo.suggestion, "langostino");
  assert.ok(typo.matches.every(({ name, included }) =>
    /langostino/i.test([name, ...(included ?? [])].join(" ")),
  ));
  assert.ok(typo.matches.length > 0);
  for (const input of ["xyz", "zzzxxxnnn", "langotsino zzz"]) {
    assert.deepEqual(search(input).matches, [], input);
    assert.equal(search(input).suggestion, undefined, input);
  }
});

test("documented flavor labels stay consistent without classifying uncertain recipes", () => {
  const tags = (id: string) => {
    const dish = dishes.find((item) => item.id === id);
    assert.ok(dish, id);
    return dishFlavorLabels(withConfirmedTastes(dish));
  };
  assert.deepEqual(tags("menu-02"), ["Salado"]);
  assert.deepEqual(tags("carta-pollo-chi-jau-kay"), tags("menu-02"));
  assert.deepEqual(tags("menu-05"), ["Dulce"]);
  assert.deepEqual(tags("carta-pollo-ti-pa-kay"), tags("menu-05"));
  assert.deepEqual(tags("menu-18"), ["Dulce"]);
  assert.deepEqual(tags("menu-23"), ["Salado", "Picante"]);
  assert.deepEqual(tags("carta-combinado-tipakay"), ["Dulce", "Salado"]);
  assert.deepEqual(tags("carta-chaufa-pollo"), ["Salado"]);
  assert.deepEqual(tags("carta-arroz-blanco"), []);
  assert.deepEqual(tags("menu-24"), []);
});
