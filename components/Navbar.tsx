import { User, ShoppingBag, Menu } from "lucide-react";

export function Navbar() {
  return (
    <nav className="absolute top-0 left-0 w-full flex items-center justify-between px-[24px] py-[20px] lg:px-[48px] lg:py-[24px] z-50 border-b-[1px] border-white/20">
      {/* Logo */}
      <div className="flex items-center gap-3 cursor-pointer">
        <div className="w-10 h-10 rounded-full border-[3px] border-white flex items-center justify-center">
          <div className="w-5 h-[3px] bg-white"></div>
        </div>
        <div className="flex flex-col leading-[0.9] font-black text-white uppercase tracking-wider text-xl">
          <span>SLAM</span>
          <span>DUNK</span>
        </div>
      </div>

      {/* Links */}
      <div className="hidden lg:flex items-center gap-12">
        <a
          href="#"
          className="text-[#304ffe] font-medium uppercase tracking-wider text-[14px] hover:opacity-80 transition-opacity"
        >
          Collections
        </a>
        <a
          href="#"
          className="text-white font-medium uppercase tracking-wider text-[14px] hover:opacity-80 transition-opacity"
        >
          Evolution
        </a>
        <a
          href="#"
          className="text-white font-medium uppercase tracking-wider text-[14px] hover:opacity-80 transition-opacity"
        >
          About
        </a>
      </div>

      {/* Icons */}
      <div className="hidden lg:flex items-center gap-8">
        <button className="text-white hover:opacity-80 transition-opacity">
          <User className="w-6 h-6" />
        </button>
        <button className="text-white hover:opacity-80 transition-opacity">
          <ShoppingBag className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className="lg:hidden flex items-center">
        <button className="text-white hover:opacity-80 transition-opacity">
          <Menu className="w-8 h-8" />
        </button>
      </div>
    </nav>
  );
}
