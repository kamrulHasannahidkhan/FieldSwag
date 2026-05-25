import { NavLink } from "react-router";
import { Search, ShoppingBag } from "lucide-react";

export default function Navbar() {
  const navItems = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "New Arrival",
      path: "/new-arrival",
    },
    {
      name: "Shop",
      path: "/shop",
    },
    {
      name: "Contact",
      path: "/contact",
    },
    {
      name: "About Us",
      path: "/about",
    },
  ];

  return (
    <header className="w-full bg-[#f3f3f3] border-b">
      <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
        {/* LOGO */}
        <div>
          <h1 className="text-3xl font-bold text-black">
            FieldSwag
          </h1>
        </div>

      {/* Center Navigation */}
        <nav className="flex items-center gap-14">
          <a
            href="/"
            className="text-[18px] font-medium text-sky-500 transition"
          >
            Home
          </a>

          <a
            href="/"
            className="text-[18px] font-medium text-black hover:text-sky-500 transition"
          >
            New Arrival
          </a>

          <a
            href="/"
            className="text-[18px] font-medium text-black hover:text-sky-500 transition"
          >
            Shop
          </a>

          <a
            href="/"
            className="text-[18px] font-medium text-black hover:text-sky-500 transition"
          >
            Contact
          </a>

          <a
            href="/"
            className="text-[18px] font-medium text-black hover:text-sky-500 transition"
          >
           About Us 
          </a>
        </nav>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-6">
          <button>
            <Search className="w-5 h-5 text-black" />
          </button>

          <button>
            <ShoppingBag className="w-5 h-5 text-black" />
          </button>

          <button className="border border-black text-black rounded-full px-8 py-3 text-sm font-medium hover:bg-green-200 hover:text-blue-600 transition">
            Sign In
          </button>
        </div>
      </div>
    </header>
  );
}