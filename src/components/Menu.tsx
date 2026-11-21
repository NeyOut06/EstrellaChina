import {
  ArrowDown,
  ArrowRight,
  CaretLeft,
  CaretRight,
  MagnifyingGlass,
  X,
} from "@phosphor-icons/react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { useCallback, useDeferredValue, useEffect, useId, useMemo, useRef, useState } from "react";
import { categories, dishes, sections } from "../data/menu";
import { createCatalogSearch, normalizeSearch } from "../lib/catalogSearch";
import type { Category, Dish, SectionId } from "../types/dish";
import { DishCard } from "./DishCard";
import "./Catalog.css";

gsap.registerPlugin(useGSAP);

const searchCatalog = createCatalogSearch(dishes);
const pageSize = 24;
const initialFilters = (section: SectionId, search = "") => ({
  section,
  category: "todos" as Category["id"],
  search,
  limit: pageSize,
});

function scrollBehavior(): ScrollBehavior {
  return matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
}

function CategoryPicker({
  options,
  selected,
  onSelect,
}: {
  options: Category[];
  selected: Category["id"];
  onSelect: (category: Category["id"]) => void;
}) {
  const groupId = useId();
  const layoutRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const optionsRef = useRef<HTMLDivElement>(null);
  const [{ overflow, left, right }, setEdges] = useState({ overflow: false, left: false, right: false });

  const updateEdges = useCallback(() => {
    const layout = layoutRef.current;
    const track = trackRef.current;
    const content = optionsRef.current;
    if (!layout || !track || !content) return;
    const next = {
      overflow: content.offsetWidth + 8 > layout.clientWidth + 1,
      left: track.scrollLeft > 1,
      right: track.scrollLeft + track.clientWidth < track.scrollWidth - 1,
    };
    setEdges((previous) => (
      previous.overflow === next.overflow && previous.left === next.left && previous.right === next.right
        ? previous
        : next
    ));
  }, []);

  useEffect(() => {
    const observer = new ResizeObserver(updateEdges);
    [layoutRef.current, trackRef.current, optionsRef.current].forEach((element) => {
      if (element) observer.observe(element);
    });
    updateEdges();
    return () => observer.disconnect();
  }, [updateEdges]);

  useEffect(() => {
    const track = trackRef.current;
    const active = optionsRef.current?.querySelector("button.active");
    if (!track || !active) return;
    const trackBox = track.getBoundingClientRect();
    const buttonBox = active.getBoundingClientRect();
    const inset = 4;
    const delta = buttonBox.left < trackBox.left + inset
      ? buttonBox.left - trackBox.left - inset
      : Math.max(0, buttonBox.right - trackBox.right + inset);
    if (delta) track.scrollBy({ left: delta, behavior: scrollBehavior() });
  }, [selected, overflow]);

  function move(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track || !(direction < 0 ? left : right)) return;
    track.scrollBy({ left: direction * track.clientWidth * 0.75, behavior: scrollBehavior() });
  }

  return (
    <div className="category-bar">
      <div ref={layoutRef} className="category-layout">
        {overflow && (
          <button
            type="button"
            className="category-arrow"
            aria-label="Desplazar categorías a la izquierda"
            aria-controls={groupId}
            aria-disabled={!left}
            onClick={() => move(-1)}
          >
            <CaretLeft size={16} aria-hidden="true" />
          </button>
        )}
        <div
          ref={trackRef}
          id={groupId}
          className="categories"
          onScroll={updateEdges}
          role="group"
          aria-label="Categorías"
        >
          <div className="category-options" ref={optionsRef}>
            {options.map((cat) => (
              <button
                type="button"
                key={cat.id}
                className={`category${selected === cat.id ? " active" : ""}`}
                aria-pressed={selected === cat.id}
                onClick={() => onSelect(cat.id)}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
        {overflow && (
          <button
            type="button"
            className="category-arrow"
            aria-label="Desplazar categorías a la derecha"
            aria-controls={groupId}
            aria-disabled={!right}
            onClick={() => move(1)}
          >
            <CaretRight size={16} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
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
  const [filters, setFilters] = useState(() => initialFilters(section));
  if (filters.section !== section) setFilters(initialFilters(section));
  const { category, search, limit } = filters;
  const [sort, setSort] = useState("menu");
  const gridRef = useRef<HTMLDivElement>(null);
  const searchField = useRef<HTMLInputElement>(null);
  const searchId = useId();
  const query = useDeferredValue(search);
  const current = sections.find((item) => item.id === section)!;
  const available = useMemo(
    () => dishes.filter((dish) => dish.section === section),
    [section],
  );
  const currentCategories = useMemo(
    () => categories.filter((cat) =>
      cat.id === "todos" || available.some((dish) => dish.category === cat.id),
    ),
    [available],
  );
  const { matches, suggestion } = useMemo(() => searchCatalog(query), [query]);
  const isSearching = Boolean(normalizeSearch(query));
  const otherSections = isSearching
    ? sections.filter((item) => item.id !== section && matches.some((dish) => dish.section === item.id))
    : [];
  const filtered = useMemo(() => {
    const result = matches.filter(
      (dish) =>
        dish.section === section && (category === "todos" || dish.category === category),
    );
    if (sort === "price-up") result.sort((a, b) => a.price - b.price);
    if (sort === "price-down") result.sort((a, b) => b.price - a.price);
    if (sort === "name")
      result.sort((a, b) => a.name.localeCompare(b.name, "es"));
    return result;
  }, [matches, section, category, sort]);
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
    setFilters(initialFilters(section));
  }
  function setQuery(value: string) {
    setFilters((previous) => ({ ...previous, search: value, limit: pageSize }));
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
      <div className="search-field">
        <MagnifyingGlass size={20} aria-hidden="true" />
        <label htmlFor={searchId} className="sr-only">Buscar en {current.name}</label>
        <input
          ref={searchField}
          id={searchId}
          type="search"
          name="busqueda-carta"
          autoComplete="off"
          maxLength={80}
          placeholder={`Buscar en ${current.name.toLowerCase()}…`}
          enterKeyHint="search"
          value={search}
          onChange={(event) => setQuery(event.target.value)}
        />
        {search && (
          <button
            type="button"
            aria-label="Borrar búsqueda"
            onClick={() => {
              setQuery("");
              searchField.current?.focus();
            }}
          >
            <X size={18} aria-hidden="true" />
          </button>
        )}
      </div>
      <div className="catalog-search-feedback" aria-live="polite">
        {suggestion && (
          <button
            type="button"
            className="catalog-correction"
            onClick={() => {
              setQuery(suggestion);
              searchField.current?.focus();
            }}
          >
            ¿Quisiste decir <strong>{suggestion}</strong>?
          </button>
        )}
        {otherSections.length > 0 && (
          <div className="catalog-alternate-sections">
            <span>Ver resultados en</span>
            {otherSections.map((item) => (
              <button
                type="button"
                key={item.id}
                onClick={() => {
                  setFilters(initialFilters(item.id, search));
                  onSectionChange(item.id);
                  searchField.current?.focus({ preventScroll: true });
                }}
              >
                {item.name} <ArrowRight size={13} aria-hidden="true" />
              </button>
            ))}
          </div>
        )}
      </div>
      {currentCategories.length > 2 && (
        <CategoryPicker
          key={section}
          options={currentCategories}
          selected={category}
          onSelect={(next) =>
            setFilters((previous) => ({ ...previous, category: next, limit: pageSize }))
          }
        />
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
                priority={index < 2}
              />
            ))}
          </div>
          {limit < filtered.length && (
            <button
              className="load-more button-secondary"
              onClick={() => setFilters((previous) => ({ ...previous, limit: previous.limit + pageSize }))}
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
          <h3>No encontramos ese plato.</h3>
          <p>Prueba otro nombre o explora nuestra carta.</p>
          <button className="button-secondary" onClick={reset}>
            Ver todas las opciones
          </button>
        </div>
      )}
      <p className="catalog-footnote">
        Las imágenes de los platos son referenciales.
      </p>
    </section>
  );
}
