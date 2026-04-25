"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Menu, X, ChevronRight } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { label: "Fleet", href: "#fleet" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className={`fixed top-0 left-0 right-0 z-30 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm py-3"
            : "bg-white py-5"
        }`}
        style={{ borderBottom: scrolled ? "1px solid #eaeaea" : "none" }}
      >
        <div className="container-main flex items-center justify-between gap-8">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2 text-[#111111] no-underline"
            style={{ textDecoration: "none" }}
          >
            <div
              className="flex items-center justify-center rounded-lg"
              style={{
                width: "32px",
                height: "32px",
                backgroundColor: "#FFD54A",
              }}
            >
              <Zap size={18} strokeWidth={2.5} color="#111111" />
            </div>
            <span
              className="text-heading"
              style={{ fontSize: "1.25rem", letterSpacing: "-0.03em" }}
            >
              BaliRide
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-[#666666] hover:text-[#111111] font-medium text-sm transition-colors duration-200 cursor-pointer bg-transparent border-none"
                style={{ fontSize: "0.9375rem" }}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleNavClick("#fleet")}
              className="accent-btn"
            >
              Book Now
              <ChevronRight size={16} strokeWidth={2.5} />
            </motion.button>
          </div>

          {/* Mobile hamburger */}
          <button
            id="mobile-menu-toggle"
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl border transition-colors"
            style={{ borderColor: "#eaeaea", backgroundColor: "transparent" }}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X size={20} color="#111111" />
            ) : (
              <Menu size={20} color="#111111" />
            )}
          </button>
        </div>
      </motion.header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overlay-backdrop md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 z-50 md:hidden flex flex-col"
              style={{
                width: "min(320px, 85vw)",
                backgroundColor: "#ffffff",
                boxShadow: "-4px 0 30px rgba(0,0,0,0.12)",
              }}
            >
              <div
                className="flex items-center justify-between p-5"
                style={{ borderBottom: "1px solid #eaeaea" }}
              >
                <span className="text-heading" style={{ fontSize: "1.125rem" }}>
                  Menu
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="w-9 h-9 flex items-center justify-center rounded-lg"
                  style={{ backgroundColor: "#f8f8f8", border: "none" }}
                >
                  <X size={18} color="#111111" />
                </button>
              </div>

              <nav className="flex flex-col p-5 gap-1 flex-1">
                {navLinks.map((link, i) => (
                  <motion.button
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    onClick={() => handleNavClick(link.href)}
                    className="flex items-center justify-between w-full px-4 py-3.5 rounded-xl text-left font-medium text-[#111111] transition-colors hover:bg-[#f8f8f8] bg-transparent border-none cursor-pointer"
                    style={{ fontSize: "1rem" }}
                  >
                    {link.label}
                    <ChevronRight size={16} color="#aaa" />
                  </motion.button>
                ))}
              </nav>

              <div className="p-5" style={{ borderTop: "1px solid #eaeaea" }}>
                <button
                  className="accent-btn w-full justify-center"
                  style={{ width: "100%" }}
                  onClick={() => handleNavClick("#fleet")}
                >
                  Book Now
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
