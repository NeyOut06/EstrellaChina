import { MagnifyingGlass, SlidersHorizontal, X } from "@phosphor-icons/react";
import { useDeferredValue, useMemo, useState } from "react";
import { categories, dishes } from "../data/menu";
import type { CategoryId, Dish } from "../types/dish";
import { DishCard } from "./DishCard";

const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

export function Menu({
  onExplore,
  onAdded,
}: {
  onExplore: (dish: Dish) => void;
  onAdded: (name: string) => void;
}) {
  const [category, setCategory] = useState<CategoryId | "todos">("todos");
  const [search, setSearch] = useState("");
  const [mildOnly, setMildOnly] = useState(false);
  const deferredSearch = useDeferredValue(search);
  const filtered = useMemo(
    () =>
      [...dishes]
        .sort((a, b) => {
          const priority = (id: string) =>
            id === "kam-lu-wantan"
              ? 0
              : id === "chaufa-especial"
                ? 1
                : id === "arroz-wok-360"
                  ? 3
                  : 2;
          return priority(a.id) - priority(b.id);
        })
        .filter(
          (d) =>
            (category === "todos" || d.category === category) &&
            (!mildOnly || d.spice === 0) &&
            normalize(
              `${d.name} ${d.description} ${d.ingredients.join(" ")}`,
            ).includes(normalize(deferredSearch.trim())),
        ),
    [category, deferredSearch, mildOnly],
  );
  function reset() {
    setSearch("");
    setCategory("todos");
    setMildOnly(false);
  }
  return (
    <section className="menu-section" id="carta" aria-labelledby="menu-title">
      <div className="menu-heading">
        <div>
          <h2 id="menu-title">
            La carta, <em>a tu gusto.</em>
          </h2>
          <p>Del primer wantán al último grano de chaufa.</p>
        </div>
        <label className="search-field glass">
          <MagnifyingGlass size={21} />
          <span className="sr-only">Buscar platos o ingredientes</span>
          <input
            type="search"
            enterKeyHint="search"
            placeholder="Buscar plato o ingrediente"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button
              type="button"
              aria-label="Borrar búsqueda"
              onClick={() => setSearch("")}
            >
              <X size={16} />
            </button>
          )}
        </label>
      </div>
      <div className="category-bar glass">
        <div className="categories" aria-label="Categorías de la carta">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={category === cat.id ? "category active" : "category"}
              aria-pressed={category === cat.id}
              onClick={() => setCategory(cat.id)}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>
      <div className="menu-utility">
        <p aria-live="polite">
          <strong>{filtered.length}</strong>{" "}
          {filtered.length === 1
            ? "plato para disfrutar"
            : "platos para disfrutar"}
        </p>
        <button
          className={`mild-filter${mildOnly ? " selected" : ""}`}
          aria-pressed={mildOnly}
          onClick={() => setMildOnly(!mildOnly)}
        >
          <SlidersHorizontal size={17} />
          Solo sin picante
          <span className="switch" aria-hidden="true" />
        </button>
      </div>
      {filtered.length ? (
        <div
          className={`dish-grid${search !== deferredSearch ? " filtering" : ""}`}
        >
          {filtered.map((dish, index) => (
            <DishCard
              key={dish.id}
              dish={dish}
              variant={
                filtered.length > 3
                  ? index < 2
                    ? "featured"
                    : index < 5
                      ? "standard"
                      : "compact"
                  : "standard"
              }
              onExplore={onExplore}
              onAdded={onAdded}
            />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <MagnifyingGlass size={38} weight="light" />
          <h3>No encontramos ese antojo</h3>
          <p>Prueba con “chaufa”, un ingrediente o una categoría diferente.</p>
          <button className="button-secondary" onClick={reset}>
            Ver toda la carta
          </button>
        </div>
      )}
      <p className="demo-note">
        Una muestra de nuestro sabor. Carta y precios de demostración; confirma
        disponibilidad y precios al pedir.
      </p>
    </section>
  );
}
