import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { personalDishes } from "../src/data/personal.ts";
import { alacarteDishes } from "../src/data/alacarte.ts";
import { familyDishes } from "../src/data/family.ts";
import { withDishReferencePhoto } from "../src/data/referenceImages.ts";

test("catalog photo routes are unique, exist and match the dish inventory", () => {
  const dishes = [...personalDishes, ...alacarteDishes, ...familyDishes];
  const mapped = dishes.map(withDishReferencePhoto).filter((dish) => dish.image);
  assert.equal(mapped.length, dishes.length, "Every catalog entry must have a reference image");
  const photoPaths = mapped.map((dish) => dish.image!);
  assert.equal(new Set(photoPaths).size, photoPaths.length);

  for (const dish of mapped) {
    const path = dish.image!;
    assert.equal(dish.imageIsReference, true);
    if (path.startsWith("/images/platos/")) assert.equal(path, `/images/platos/${dish.id}.webp`);
    const bytes = readFileSync(new URL(`../public${path}`, import.meta.url));
    assert.equal(bytes.toString("ascii", 8, 12), "WEBP", path);
  }

  const local = readdirSync(new URL("../public/images/platos/", import.meta.url))
    .filter((entry) => entry.endsWith(".webp"))
    .map((entry) => `/images/platos/${entry}`)
    .sort();
  assert.deepEqual(photoPaths.filter((path) => path.startsWith("/images/platos/")).sort(), local);

  const manifest = JSON.parse(readFileSync(new URL("../public/images/reference-image-manifest.json", import.meta.url), "utf8"));
  assert.equal(manifest.catalog.totalDishes, dishes.length);
  assert.deepEqual(manifest.catalog.generated.ids.map((id: string) => `/images/platos/${id}.webp`).sort(), local);
  assert.deepEqual(manifest.catalog.thirdPartyReferences, Object.fromEntries(
    mapped.filter((dish) => !dish.image!.startsWith("/images/platos/")).map((dish) => [dish.id, dish.image]),
  ));
});
