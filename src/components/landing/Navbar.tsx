"use client";

import { useState, useEffect } from "react";
import { useModal } from "@/components/providers/ModalProvider";

export function Navbar() {
  const { openModal } = useModal();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600">
              <span className="text-sm font-bold text-white">F</span>
            </div>
            <span className="text-lg font-bold text-slate-900">Findex</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            <a
              href="#problema"
              className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
            >
              Problema
            </a>
            <a
              href="#solucion"
              className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
            >
              Solución
            </a>
            <a
              href="#como-funciona"
              className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
            >
              Cómo funciona
            </a>
            <a
              href="#faq"
              className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
            >
              FAQ
            </a>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={openModal}
              className="hidden sm:inline-flex rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-600/20"
            >
              Solicitar acceso anticipado
            </button>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden rounded-lg p-2 text-slate-600 hover:bg-slate-100"
              aria-label="Menú"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                {mobileOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-slate-200 py-4 space-y-3 animate-fade-in">
            <a
              href="#problema"
              onClick={() => setMobileOpen(false)}
              className="block text-sm text-slate-600 hover:text-slate-900 py-1"
            >
              Problema
            </a>
            <a
              href="#solucion"
              onClick={() => setMobileOpen(false)}
              className="block text-sm text-slate-600 hover:text-slate-900 py-1"
            >
              Solución
            </a>
            <a
              href="#como-funciona"
              onClick={() => setMobileOpen(false)}
              className="block text-sm text-slate-600 hover:text-slate-900 py-1"
            >
              Cómo funciona
            </a>
            <a
              href="#faq"
              onClick={() => setMobileOpen(false)}
              className="block text-sm text-slate-600 hover:text-slate-900 py-1"
            >
              FAQ
            </a>
            <button
              onClick={() => {
                setMobileOpen(false);
                openModal();
              }}
              className="w-full rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-brand-700"
            >
              Solicitar acceso anticipado
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
