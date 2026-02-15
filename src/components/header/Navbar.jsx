"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import logo from "../../assets/VitaSync.png";
import { MdMenu, MdClose } from "react-icons/md";

const menuItems = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "Booking",
    href: "/booking",
  },
  {
    title: "My Booking",
    href: "/my-booking",
  },
];

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-background-dark/80 backdrop-blur-md px-6 lg:px-20 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="size-10 flex items-center justify-center rounded-lg">
            <Image src={logo} alt="Logo" width={40} height={40} />
          </div>
          <h2 className="text-white text-2xl font-extrabold tracking-tight">
            Care-io
          </h2>
        </div>
        
        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-10">
          {menuItems.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="text-slate-400 hover:text-primary transition-colors text-sm font-semibold"
            >
              {item.title}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-6">
          <button className="hidden lg:flex items-center justify-center rounded-xl h-11 px-6 bg-primary text-white text-sm font-bold transition-transform hover:scale-105 active:scale-95">
            Book Care Now
          </button>
          
          {/* Profile */}
          <div
            className="size-10 rounded-full border-2 border-primary/20 bg-cover bg-center cursor-pointer"
            data-alt="User profile avatar"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBk-2hE_pgM4EyNnNB130W72pB-i26uz4zjShYqwaIWOkMDm-MCukhrVQ2fMIgz5CZzi36Bt5FsiifUJfc4Xb7TmVm-gDsr4_7-UIV2CjZKrfNQ5opGgQwmh5rAnYSXT4cDuDJdsBcVbXX7uOw4SHDGKL8-6UpH7jvR76wFMvFOruA110HNk-wp00bwWFSvGof8GI4vfOIfDExAy6hAzILLyhcuRu6ATxNZ1D7M7emmWHWPBH8KjDGLqanlVxHA2Y23AbP8QVyjAQ')",
            }}
          ></div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <MdClose className="text-3xl" />
            ) : (
              <MdMenu className="text-3xl" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background-dark/95 backdrop-blur-md border-b border-white/5 py-4 px-6 flex flex-col gap-4">
          {menuItems.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="text-slate-400 hover:text-primary transition-colors text-lg font-semibold block py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.title}
            </Link>
          ))}
          <button className="w-full flex items-center justify-center rounded-xl h-11 px-6 bg-primary text-white text-sm font-bold transition-transform hover:scale-105 active:scale-95 mt-2">
            Book Care Now
          </button>
        </div>
      )}
    </header>
  );
}

export default Navbar;
