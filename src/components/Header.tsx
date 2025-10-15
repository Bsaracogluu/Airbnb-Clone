import React from "react";

import { Link } from "react-router";

import { Search, Plus } from "lucide-react";

const Header = () => {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between shadow-xl px-8 bg-gradient-to-r from-amber-800 to-amber-700 w-full py-3">
      <div className="text-2xl font-serif font-bold text-white tracking-wider drop-shadow-md">
        YaylaEvleri<span className="text-amber-300">.com</span>
      </div>

      <div className="relative flex items-center">
        <Search className="pointer-events-none absolute left-3 h-5 w-5 text-amber-300" />
        <input
          type="text"
          placeholder="Bir bölge, bir ev ara..."
          className="w-72 rounded-full bg-amber-900/60 py-2 pl-10 pr-4 text-white placeholder-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-300 transition-all duration-200"
        />
      </div>

      <div className="flex items-center space-x-3 text-white font-medium">
        <Link
          to={"/"}
          className="hover:bg-amber-700/70 transition-all duration-300 rounded-lg p-3 active:scale-95"
        >
          Anasayfa
        </Link>
        <Link
          to={"/houses"}
          className="hover:bg-amber-700/70 transition-all duration-300 rounded-lg p-3 active:scale-95"
        >
          Tüm Molalar
        </Link>

        <Link
          to={"/houses/add"}
          className="flex items-center gap-2 bg-amber-600 hover:bg-amber-500 transition-all duration-300 rounded-full px-5 py-2 text-sm font-semibold shadow-md active:scale-95"
        >
          Evini Listele
          <Plus className="w-4 h-4" />
        </Link>
      </div>
    </nav>
  );
};

export default Header;
