import { Check, ShoppingBag } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import type { Dish } from "./types/dish";
import { dishes } from "./data/menu";
import { useCart } from "./hooks/useCart";
import { formatPrice } from "./lib/utils";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Menu } from "./components/Menu";
import { DishDetail } from "./components/DishDetail";
import { OrderPanel } from "./components/OrderPanel";
import { Footer } from "./components/Footer";

export default function App() {
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { count, subtotal } = useCart();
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
  const featured = dishes.find((d) => d.id === "kam-lu-wantan") ?? dishes[0];
  return (
    <>
      <Navbar onCart={() => setCartOpen(true)} />
      <main>
        <Hero
          featured={featured}
          immersive={dishes.find((d) => d.id === "arroz-wok-360")}
          onExplore={setSelectedDish}
        />
        <Menu onExplore={setSelectedDish} onAdded={added} />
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
      {count > 0 && (
        <button
          className="mobile-cart glass"
          onClick={() => setCartOpen(true)}
          aria-label={`Ver mi pedido, ${count} productos, ${formatPrice(subtotal)}`}
        >
          <span>
            <ShoppingBag size={20} />
            <b>{count}</b>Ver mi pedido
          </span>
          <strong>{formatPrice(subtotal)}</strong>
        </button>
      )}
    </>
  );
}
