"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 py-4">
      <div
        className={`w-full max-w-6xl rounded-full border border-white/20 transition-all duration-300 ${
          isScrolled
            ? "bg-neutral-900/80 backdrop-blur-md"
            : "bg-neutral-950/60 backdrop-blur-md"
        }`}
      >
        <div className="w-full flex items-center justify-between px-8 py-4">
          {/* Logo */}
          <Image
            src="/logo.png"
            alt="Raid Arena Logo"
            width={140}
            height={50}
            priority
            style={{ width: "auto", height: "auto" }}
            className="object-contain h-auto drop-shadow-lg"
          />

          {/* Center Navigation Links - Desktop */}
          <nav className="hidden md:flex gap-8"></nav>

          {/* Right Side - App Button & Hamburger */}
          <div className="flex items-center gap-5">
            {/* App Button */}
            <button
              className="px-8 font-custom py-2 rounded-md font-medium transition-all duration-200"
              style={{
                borderWidth: "1px",
                borderColor: "#e69e22",
                color: isHovered ? "black" : "#e69e22",
                backgroundColor: isHovered ? "#e69e22" : "transparent",
              }}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              App
            </button>

            {/* Hamburger Menu - Right */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              style={{ color: "#ffdea4" }}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isOpen && (
          <div className="md:hidden border-t border-white/20 pt-4 pb-4 px-8 rounded-b-full">
            <nav className="flex flex-col gap-4"></nav>
          </div>
        )}
      </div>
    </header>
  );
}
