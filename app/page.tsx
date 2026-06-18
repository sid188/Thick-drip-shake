"use client";

import Navbar from "./components/Navbar";
import { menu } from "./data/menu";
import { FaWhatsapp, FaInstagram, FaMoon, FaSun, FaShoppingCart, FaTrashAlt } from "react-icons/fa";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

type CartItem = {
  name: string;
  price: number;
  qty: number;
};

const WHATSAPP_NUMBER = "918767572530";

export default function Home() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    const storedTheme = localStorage.getItem("thick-drip-theme");

    if (storedTheme === "dark" || storedTheme === "light") {
      setTheme(storedTheme);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("thick-drip-theme", theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const addToCart = (name: string, price: number) => {
    setShowCart(true);
    setCart((current) => {
      const existing = current.find((item) => item.name === name);
      if (existing) {
        return current.map((item) =>
          item.name === name ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...current, { name, price, qty: 1 }];
    });
  };

  const updateQty = (name: string, delta: number) => {
    setCart((current) =>
      current
        .map((item) =>
          item.name === name
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const clearCart = () => setCart([]);

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  const handlePlaceOrder = () => {
    if (!cart.length) return;

    const orderLines = cart.map(
      (item) => `${item.qty} x ${item.name} - ₹${item.price * item.qty}`
    );
    const message = `Hi Thick Drip,%0A%0AI'd like to place an order:%0A${orderLines.join(
      "%0A"
    )}%0A%0ATotal: ₹${total}%0A%0APlease confirm the delivery details.`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
      "_blank"
    );
  };

 const heroBg =
  theme === "dark"
    ? "bg-gradient-to-br from-black via-zinc-950 to-amber-950 text-white"
    : "bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 text-slate-900";

const sectionBg =
  theme === "dark"
    ? "bg-gradient-to-b from-zinc-950 via-black to-zinc-950 text-white"
    : "bg-gradient-to-b from-white to-yellow-50 text-slate-900";

const cardBg =
  theme === "dark"
    ? "bg-zinc-900/70 backdrop-blur-sm border-yellow-900/40 shadow-2xl"
    : "bg-white/90 backdrop-blur-sm border-yellow-200 shadow-xl";
  const cartPanelClasses = theme === "dark"
    ? "rounded-3xl border border-zinc-800 bg-black/70 p-6 text-white shadow-xl"
    : "rounded-3xl border border-slate-200 bg-white p-6 text-slate-950 shadow-xl";

  return (
  <div
    className={`${heroBg} min-h-screen relative overflow-hidden`}
  >
    {theme === "dark" && (
      <>
        <div className="absolute top-0 left-0 w-[700px] h-[700px] bg-yellow-500/10 blur-3xl rounded-full" />
        <div className="absolute bottom-0 right-0 w-[700px] h-[700px] bg-amber-500/10 blur-3xl rounded-full" />
      </>
    )}

  {theme === "light" && (
  <>
    <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-yellow-500/10
blur-3xl rounded-full" />
    <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-amber-300/20 blur-3x1 rounded-full" />
  </>
)}
      <button
        onClick={() => {
          setShowCart(true);

          setTimeout(() => {
            document
              .getElementById("cart")
              ?.scrollIntoView({ behavior: "smooth" });
          }, 100);
        }}
        className="fixed bottom-6 right-6 z-50 bg-yellow-400 text-black px-5 py-3 rounded-full shadow-xl font-bold"
      >
        🛒 {cart.reduce((sum, item) => sum + item.qty, 0)}
      </button>
      <Navbar
        theme={theme}
        toggleTheme={() =>
          setTheme(theme === "dark" ? "light" : "dark")
        }
      />
      <main className={`min-h-screen flex flex-col items-center justify-center text-center px-6 py-14 ${heroBg}`}>
        <div className="w-full max-w-6xl">
          <div className="flex flex-col items-center text-center">
            <div className="flex flex-col items-center">
  <video
    autoPlay
    muted
    loop
    playsInline
    className="w-80 md:w-128 mb-6 rounded-2xl"
  >
    <source src="/videos/logo-video.mp4" type="video/mp4" />
  </video>

  <h1 className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-600 bg-clip-text text-transparent">
    THICK DRIP
  </h1>

  <p className="text-lg md:text-2xl mt-4 max-w-2xl text-gray-300">
    Premium Thick Shakes, Brownies, Kunafa & Desserts
  </p>
</div>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <a
              href="#menu"
              className="bg-yellow-400 text-black px-8 py-4 rounded-xl font-bold hover:scale-105 transition"
            >
              View Menu
            </a>
            <button
              onClick={() => {
                setShowCart(true);

                setTimeout(() => {
                  document
                    .getElementById("cart")
                    ?.scrollIntoView({ behavior: "smooth" });
                }, 100);
              }}
              className={
                theme === "dark"
                  ? "bg-white/10 border border-white/20 px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition"
                  : "bg-slate-100 border border-slate-300 text-slate-950 px-8 py-4 rounded-xl font-bold hover:bg-slate-200 transition"
              }
            >
              View Cart
            </button>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-yellow-400 px-8 py-4 rounded-xl hover:bg-yellow-500 transition"
            >
              <FaWhatsapp />
              Order Now
            </a>
            <a
              href="https://www.instagram.com/thickdrip.india/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-yellow-400 px-8 py-4 rounded-xl hover:bg-yellow-500 transition"
            >
              <FaInstagram />
              Instagram
            </a>
          </div>
        </div>
      </main>

      <section id="menu" className={`w-full py-20 ${sectionBg}`}>
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-5xl font-bold text-center mb-16 text-yellow-400">
            Our Menu
          </h2>

          {menu.map((category) => (
            <div key={category.category} className="mb-16">
              <h3 className="text-3xl font-bold mb-8 text-yellow-300">
                {category.category}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className={`rounded-2xl overflow-hidden border ${cardBg} hover:border-yellow-500 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300`}
                  >
                    {item.image && (
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={400}
                        height={300}
                        className="w-full h-52 object-contain p-4 mt-3"
                      />
                    )}
                    <div className="p-5">
                      <h4 className="font-semibold text-lg">{item.name}</h4>
                      <p className="text-yellow-400 mt-2 font-bold">
                        ₹{item.price}
                      </p>
                      <button
                        onClick={() => addToCart(item.name, item.price)}
                        className="mt-4 inline-flex items-center justify-center rounded-full bg-yellow-400 px-4 py-2 text-black font-semibold hover:bg-yellow-300 transition"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {showCart && (
        <section id="cart" className={`w-full py-20 ${sectionBg}`}>
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="text-4xl font-bold text-yellow-400">Your Cart</h2>
                <button
                  onClick={() => setShowCart(false)}
                  className="mt-3 bg-red-500 text-white px-4 py-2 rounded-lg"
                >
                  Close Cart
                </button>
                <p className="text-gray-300 mt-2">
                  Add items from the menu to build your order, then place it via WhatsApp.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={clearCart}
                  className="inline-flex items-center gap-2 rounded-full border border-red-500 px-5 py-3 text-red-200 hover:bg-red-500/10 transition"
                >
                  <FaTrashAlt /> Clear Cart
                </button>
                <button
                  onClick={handlePlaceOrder}
                  disabled={!cart.length}
                  className="inline-flex items-center gap-2 rounded-full bg-green-500 px-5 py-3 text-black font-semibold hover:bg-green-400 transition disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <FaWhatsapp /> Place Order
                </button>
              </div>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-[2fr_1fr]">
              <div className={cartPanelClasses}>
                {cart.length ? (
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div key={item.name} className="flex items-center justify-between gap-4 rounded-2xl bg-white/5 p-4">
                        <div>
                          <p className="font-semibold">{item.name}</p>
                          <p className="text-sm text-gray-300">
                            ₹{item.price} each
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQty(item.name, -1)}
                            className="rounded-full bg-white/10 px-3 py-1"
                          >
                            -
                          </button>
                          <span className="min-w-[2rem] text-center">{item.qty}</span>
                          <button
                            onClick={() => updateQty(item.name, 1)}
                            className="rounded-full bg-white/10 px-3 py-1"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-3xl border border-dashed border-zinc-700 bg-white/5 p-10 text-center text-gray-300">
                    <FaShoppingCart className="mx-auto mb-4 text-4xl text-yellow-400" />
                    <p className="text-lg font-semibold">Your cart is empty.</p>
                    <p className="mt-2 text-sm text-gray-400">
                      Tap "Add to Cart" on any menu item to see it here.
                    </p>
                  </div>
                )}
              </div>

              <div className={`rounded-3xl border ${cardBg} p-6`}>
                <h3 className="text-2xl font-bold mb-6">Order Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-gray-300">
                    <span>Items</span>
                    <span>{cart.length}</span>
                  </div>
                  <div className="flex justify-between text-gray-300">
                    <span>Total</span>
                    <span className="font-semibold">
                      ₹{total}
                    </span>
                  </div>
                </div>
                <p className="mt-6 text-sm text-gray-500">
                  When you place the order, the bill details will be sent to WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      <section id="about" className={`py-20 px-10 ${theme === "dark" ? "bg-black text-white" : "bg-slate-50 text-slate-900"}`}>
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-4xl font-bold mb-6">About Thick Drip</h2>
          <p className={theme === "dark" ? "max-w-3xl text-gray-300" : "max-w-3xl text-slate-700"}>
            Thick Drip serves premium thick shakes, brownies, Ferrero specials, Nutella desserts, cold coffee,
            sizzling brownies and authentic Kunafa desserts.
          </p>
        </div>
      </section>
    </div>
  );
}
