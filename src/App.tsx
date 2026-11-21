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
import { Footer, RestaurantStory } from "./components/Footer";
import { BranchDialog } from "./components/BranchDialog";
import { LegalPage, getLegalRoute, legalPaths } from "./components/LegalPages";
import { getBranch, type BranchId } from "./data/branches";

const branchStorageKey = "estrella-china-branch-v1";

function readBranchId(): BranchId | undefined {
  try {
    return getBranch(sessionStorage.getItem(branchStorageKey))?.id;
  } catch {
    return undefined;
  }
}

function currentLegalRoute() {
  return getLegalRoute(location.pathname, location.hash);
}

export default function App() {
  const [branchId, setBranchId] = useState(readBranchId);
  const [branchOpen, setBranchOpen] = useState(false);
  const [legalRoute, setLegalRoute] = useState(currentLegalRoute);
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [section, setSection] = useState<SectionId>("menu");
  const [announcement, setAnnouncement] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const branchTrigger = useRef<HTMLButtonElement>(null);
  const { count } = useCart();
  const branch = getBranch(branchId);

  useEffect(() => {
    function syncRoute() {
      const route = currentLegalRoute();
      if (route && location.pathname === "/") {
        history.replaceState(null, "", legalPaths[route]);
      }
      setLegalRoute(route);
    }
    syncRoute();
    window.addEventListener("hashchange", syncRoute);
    window.addEventListener("popstate", syncRoute);
    return () => {
      window.removeEventListener("hashchange", syncRoute);
      window.removeEventListener("popstate", syncRoute);
    };
  }, []);

  function chooseBranch(id: BranchId) {
    const next = getBranch(id);
    if (!next) return;
    setBranchId(next.id);
    setBranchOpen(false);
    try {
      sessionStorage.setItem(branchStorageKey, next.id);
    } catch {
      // The branch remains active for the current page when storage is blocked.
    }
  }

  function openCart() {
    if (branch) setCartOpen(true);
    else setBranchOpen(true);
  }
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
  if (legalRoute) return <LegalPage route={legalRoute} branch={branch ?? null} />;

  return (
    <div className="catalog-app">
      <Navbar
        onCart={openCart}
        branchName={branch?.name}
        branchTrigger={branchTrigger}
        onBranch={() => setBranchOpen(true)}
      />
      <main>
        <section className="catalog-intro" id="inicio">
          <div>
            <h1>Elige tu antojo.</h1>
            <p>
              <MapPin size={14} aria-hidden="true" />
              {branch && <>{branch.name} <span>·</span> </>}Delivery y recojo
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
        <RestaurantStory />
      </main>
      <Footer branch={branch ?? null} />
      <DishDetail
        dish={selectedDish}
        onClose={() => setSelectedDish(null)}
        onAdded={added}
      />
      {branch && (
        <OrderPanel branch={branch} open={cartOpen} onClose={() => setCartOpen(false)} />
      )}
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
                openCart();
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
          onClick={openCart}
          aria-label={`Abrir mi pedido, ${count} productos`}
        >
          <ShoppingBag size={23} />
          {count > 0 && <b>{count}</b>}
          <span>Pedido</span>
        </button>
      </nav>
      <BranchDialog
        open={!branch || branchOpen}
        activeId={branch?.id}
        onSelect={chooseBranch}
        onCancel={() => setBranchOpen(false)}
        onClosed={() => branchTrigger.current?.focus({ preventScroll: true })}
      />
    </div>
  );
}
