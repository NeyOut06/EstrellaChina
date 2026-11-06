import {
  BookOpen,
  BowlFood,
  Check,
  ShoppingBag,
  UsersThree,
  MapPin,
} from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import type { Dish, SectionId } from "./types/dish";
import { useCart } from "./hooks/useCart";
import { Navbar } from "./components/Navbar";
import { Menu } from "./components/Menu";
import { DishDetail } from "./components/DishDetail";
import { OrderPanel } from "./components/OrderPanel";
import { Footer } from "./components/Footer";

export default function App() {
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [section, setSection] = useState<SectionId>("menu");
  const [announcement, setAnnouncement] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { count } = useCart();
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  function added(name: string) {
    setAnnouncement(`${name} agregado a tu pedido`);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAnnouncement(""), 2800);
  }
  function chooseSection(next: SectionId) {
    setSection(next);
    document
      .getElementById("carta")
      ?.scrollIntoView({
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
  }
  return (
    <div className="catalog-app">
      <Navbar onCart={() => setCartOpen(true)} />
      <main>
        <section className="catalog-intro" id="inicio">
          <div>
            <h1>Elige tu antojo.</h1>
            <p>
              <MapPin size={14} /> Chorrillos <span>·</span> Delivery y recojo
            </p>
          </div>
          <span className="intro-signature">
            Cocina cantonesa.
            <br />
            <em>Corazón peruano.</em>
          </span>
        </section>
        <Menu
          section={section}
          onSectionChange={chooseSection}
          onExplore={setSelectedDish}
          onAdded={added}
        />
        <Footer />
      </main>
      <DishDetail
        dish={selectedDish}
        onClose={() => setSelectedDish(null)}
        onAdded={added}
      />
      <OrderPanel open={cartOpen} onClose={() => setCartOpen(false)} />
      <div
        className={`toast glass${announcement ? " visible" : ""}`}
        role="status"
        aria-live="polite"
      >
        {announcement && (
          <>
            <Check size={18} />
            <span>{announcement}</span>
            <button
              onClick={() => {
                setSelectedDish(null);
                setCartOpen(true);
              }}
            >
              Ver pedido
            </button>
          </>
        )}
      </div>
      <nav className="bottom-nav" aria-label="Navegación de la carta">
        <button
          aria-current={section === "menu" ? "page" : undefined}
          onClick={() => chooseSection("menu")}
        >
          <BowlFood size={23} />
          <span>Menú</span>
        </button>
        <button
          aria-current={section === "carta" ? "page" : undefined}
          onClick={() => chooseSection("carta")}
        >
          <BookOpen size={23} />
          <span>Carta</span>
        </button>
        <button
          aria-current={section === "familiares" ? "page" : undefined}
          onClick={() => chooseSection("familiares")}
        >
          <UsersThree size={23} />
          <span>Combos</span>
        </button>
        <button
          className="bottom-order"
          onClick={() => setCartOpen(true)}
          aria-label={`Abrir mi pedido, ${count} productos`}
        >
          <ShoppingBag size={23} />
          {count > 0 && <b>{count}</b>}
          <span>Pedido</span>
        </button>
      </nav>
    </div>
  );
}
