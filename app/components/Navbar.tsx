import Image from "next/image";
import { FaMoon, FaSun } from "react-icons/fa";

type NavbarProps = {
  theme?: "dark" | "light";
  toggleTheme?: () => void;
};

export default function Navbar({
  theme = "dark",
  toggleTheme,
}: NavbarProps) {
  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 md:px-8 py-4 border-b backdrop-blur-md transition-all duration-300 ${
        theme === "dark"
          ? "bg-black/90 text-white border-zinc-800"
          : "bg-gradient-to-r from-yellow-100 via-amber-50 to-white text-slate-900 border-yellow-200 shadow-lg"
      }`}
    >
      {/* Logo */}
      <div className="flex items-center gap-3">
        <Image
          src="/logo/thickdriplogopng.png"
          alt="Thick Drip"
          width={60}
          height={60}
          priority
          className="rounded-full"
        />

        <div>
          <h1 className="text-xl md:text-2xl font-extrabold bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-600 bg-clip-text text-transparent">
            THICK DRIP
          </h1>

          <p
            className={`text-xs ${
              theme === "dark"
                ? "text-zinc-400"
                : "text-amber-700"
            }`}
          >
            Premium Shakes & Desserts
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center gap-3 md:gap-6">
        <a
          href="#menu"
          className="font-medium hover:text-yellow-500 transition"
        >
          Menu
        </a>

        <a
          href="#about"
          className="font-medium hover:text-yellow-500 transition"
        >
          About
        </a>

        <a
          href="#cart"
          className="font-medium hover:text-yellow-500 transition"
        >
          Cart
        </a>

        <button
          onClick={toggleTheme}
          aria-label="Toggle Theme"
          className="flex items-center justify-center rounded-full bg-yellow-400 p-3 text-black shadow-lg hover:bg-yellow-300 hover:scale-110 transition-all duration-300"
        >
          {theme === "dark" ? (
            <FaSun size={18} />
          ) : (
            <FaMoon size={18} />
          )}
        </button>
      </div>
    </nav>
  );
}