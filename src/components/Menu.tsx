import { ArrowDown, MagnifyingGlass, X } from "@phosphor-icons/react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { useDeferredValue, useMemo, useState, useEffect, useRef } from "react";
import { categories, dishes, sections } from "../data/menu";
import type { CategoryId, Dish, SectionId } from "../types/dish";
import { DishCard } from "./DishCard";

gsap.registerPlugin(useGSAP);

const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
export function Menu({
  section,
  onSectionChange,
  onExplore,
  onAdded,
}: {
  section: SectionId;
  onSectionChange: (section: SectionId) => void;
  onExplore: (dish: Dish) => void;
  onAdded: (name: string) => void;
}) {
  const [category, setCategory] = useState<CategoryId | "todos">("todos");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("menu");
  const [limit, setLimit] = useState(24);
  const gridRef = useRef<HTMLDivElement>(null);
  const query = useDeferredValue(search);
  useEffect(() => {
    setCategory("todos");
    setLimit(24);
    setSearch("");
  }, [section]);
  const current = sections.find((item) => item.id === section)!;
  const available = useMemo(
    () => dishes.filter((dish) => dish.section === section),
    [section],
  );
  const currentCategories = categories.filter(
    (cat) =>
      cat.id === "todos" || available.some((dish) => dish.category === cat.id),
  );
  const filtered = useMemo(() => {
    const result = available.filter(
      (dish) =>
        (category === "todos" || dish.category === category) &&
        normalize(
          `${dish.name} ${dish.code ?? ""} ${dish.description} ${(dish.included ?? []).join(" ")}`,
        ).includes(normalize(query.trim())),
    );
    if (sort === "price-up") result.sort((a, b) => a.price - b.price);
    if (sort === "price-down") result.sort((a, b) => b.price - a.price);
    if (sort === "name")
      result.sort((a, b) => a.name.localeCompare(b.name, "es"));
    return result;
  }, [available, category, query, sort]);
  useGSAP(
    () => {
      if (!gridRef.current) return;
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".dish-card",
          { autoAlpha: 0, y: 14, scale: 0.985 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.38,
            ease: "power2.out",
            stagger: { each: 0.025, from: "start", grid: "auto" },
            clearProps: "transform,opacity,visibility",
          },
        );
      });
      return () => media.revert();
    },
    {
      scope: gridRef,
      dependencies: [section, category, query, sort, limit],
      revertOnUpdate: true,
    },
  );
  function reset() {
    setCategory("todos");
    setSearch("");
    setLimit(24);
  }
  return (
    <section
      className="menu-section mobile-catalog"
      id="carta"
      aria-labelledby="menu-title"
    >
      <div className="section-tabs" aria-label="Tipo de pedido">
        {sections.map((item) => (
          <button
            key={item.id}
            className={section === item.id ? "active" : ""}
            aria-pressed={section === item.id}
            onClick={() => onSectionChange(item.id)}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div className="catalog-heading">
        <div>
          <h2 id="menu-title">{current.name}</h2>
          <p>{current.description}</p>
        </div>
        <span className="product-count" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "opción" : "opciones"}
        </span>
      </div>
      <label className="search-field">
        <MagnifyingGlass size={20} />
        <span className="sr-only">Buscar en {current.name}</span>
        <input
          type="search"
          name="busqueda-carta"
          autoComplete="off"
          placeholder={`Buscar en ${current.name.toLowerCase()}…`}
          enterKeyHint="search"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setLimit(24);
          }}
        />
        {search && (
          <button aria-label="Borrar búsqueda" onClick={() => setSearch("")}>
            <X size={18} />
          </button>
        )}
      </label>
      {currentCategories.length > 2 && (
        <div className="category-bar">
          <div className="categories" aria-label="Categorías">
            {currentCategories.map((cat) => (
              <button
                key={cat.id}
                className={`category${category === cat.id ? " active" : ""}`}
                aria-pressed={category === cat.id}
                onClick={() => {
                  setCategory(cat.id);
                  setLimit(24);
                }}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="catalog-utility">
        <span>
          {section === "menu"
            ? "Entrada incluida"
            : section === "familiares"
              ? "Opciones para compartir"
              : "Porciones y especialidades"}
        </span>
        <label>
          Ordenar{" "}
          <select
            aria-label="Ordenar productos"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            <option value="menu">Del menú</option>
            <option value="price-up">Menor precio</option>
            <option value="price-down">Mayor precio</option>
            <option value="name">Nombre A–Z</option>
          </select>
        </label>
      </div>
      {filtered.length ? (
        <>
          <div
            ref={gridRef}
            className={`dish-grid${search !== query ? " filtering" : ""}`}
          >
            {filtered.slice(0, limit).map((dish, index) => (
              <DishCard
                key={dish.id}
                dish={dish}
                onExplore={onExplore}
                onAdded={onAdded}
                priority={index < 4}
              />
            ))}
          </div>
          {limit < filtered.length && (
            <button
              className="load-more button-secondary"
              onClick={() => setLimit((value) => value + 24)}
            >
              Ver más platos{" "}
              <span>
                {Math.min(limit, filtered.length)} de {filtered.length}
              </span>
              <ArrowDown size={18} />
            </button>
          )}
        </>
      ) : (
        <div className="no-results">
          <MagnifyingGlass size={32} />
          <h3>No encontramos ese plato</h3>
          <p>
            Prueba otro nombre o vuelve a todas las opciones de esta sección.
          </p>
          <button className="button-secondary" onClick={reset}>
            Ver todas las opciones
          </button>
        </div>
      )}
      <p className="catalog-footnote">
        Precios según la carta del restaurante. Confirma disponibilidad al
        pedir. Las fotografías disponibles son referenciales.
      </p>
    </section>
  );
}
