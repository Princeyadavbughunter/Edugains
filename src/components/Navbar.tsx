"use client";

import { useState } from "react";
import Link from "next/link";
import type { ModalMode } from "./AuthCallModal";

interface NavbarProps {
  onOpenModal: (mode: Exclude<ModalMode, null>) => void;
}

const PUBLICATION_ITEMS = [
  { label: "Case Studies", href: "#publication" },
  { label: "FX Market Insights", href: "#publication" },
  { label: "FEMA & RBI Circulars", href: "#publication" },
];

export function Navbar({ onOpenModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pubOpen, setPubOpen] = useState(false);

  return (
    <header className="animate-hero-enter relative z-30 w-full pt-4 sm:pt-6">
      <div className="mx-auto max-w-[1762px] px-4 sm:px-8 lg:px-14">
        <nav
          aria-label="Primary Navigation"
          className="flex h-[68px] items-center justify-between rounded-full border border-white/15 bg-white/10 px-6 shadow-[0_8px_32px_rgba(0,0,0,0.22)] backdrop-blur-md transition-colors duration-300 hover:border-white/25 sm:h-[82px] sm:px-10 lg:px-14"
        >
          {/* Wordmark */}
          <Link
            href="/"
            className="text-[22px] font-bold tracking-[0.02em] text-white uppercase transition-opacity hover:opacity-90 sm:text-[26px]"
          >
            Edugains
          </Link>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-8 lg:flex xl:gap-12">
            {[
              { label: "Home", href: "#home" },
              { label: "About Us", href: "#about" },
              { label: "Services", href: "#services" },
            ].map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="relative py-1 text-[16px] tracking-[0.02em] text-[#f2f0ed] transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:origin-center after:scale-x-0 after:bg-[#d5b06a] after:transition-transform after:duration-300 hover:text-[#d5b06a] hover:after:scale-x-100"
                >
                  {item.label}
                </a>
              </li>
            ))}

            <li
              className="relative"
              onMouseEnter={() => setPubOpen(true)}
              onMouseLeave={() => setPubOpen(false)}
            >
              <a
                href="#publication"
                onClick={() => setPubOpen((p) => !p)}
                className="relative inline-flex items-center gap-1.5 py-1 text-[16px] tracking-[0.02em] text-white transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:origin-center after:scale-x-0 after:bg-[#d5b06a] after:transition-transform after:duration-300 hover:text-[#d5b06a] hover:after:scale-x-100"
              >
                Publication
              </a>
              {pubOpen && (
                <div className="animate-panel-swap absolute top-full left-1/2 z-40 mt-3 w-56 -translate-x-1/2 rounded-2xl border border-white/15 bg-[#2e323d]/95 p-2 shadow-2xl backdrop-blur-xl">
                  {PUBLICATION_ITEMS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setPubOpen(false)}
                      className="block rounded-xl px-4 py-2.5 text-sm text-white/90 transition-colors hover:bg-[#447d7e] hover:text-white"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </li>

            <li>
              <a
                href="#contact"
                className="relative py-1 text-[16px] tracking-[0.02em] text-[#f2f0ed] transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:origin-center after:scale-x-0 after:bg-[#d5b06a] after:transition-transform after:duration-300 hover:text-[#d5b06a] hover:after:scale-x-100"
              >
                Contact Us
              </a>
            </li>
          </ul>

          {/* Desktop Auth Actions */}
          <div className="hidden items-center gap-8 lg:flex">
            <button
              type="button"
              onClick={() => onOpenModal("login")}
              className="cursor-pointer text-[16px] font-bold text-white transition-colors hover:text-[#d5b06a]"
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => onOpenModal("register")}
              className="cursor-pointer rounded-[40px] border border-white px-8 py-3 text-[16px] font-bold text-white transition-all duration-300 hover:scale-[1.03] hover:bg-white hover:text-[#303542] active:scale-[0.98]"
            >
              Register
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/5 text-white transition-colors hover:bg-white/15 lg:hidden"
          >
            {mobileOpen ? (
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </nav>

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <div className="animate-panel-swap mt-3 rounded-3xl border border-white/20 bg-[#2e323d]/95 p-6 shadow-2xl backdrop-blur-xl lg:hidden">
            <ul className="flex flex-col gap-4 text-[16px]">
              {[
                { label: "Home", href: "#home" },
                { label: "About Us", href: "#about" },
                { label: "Services", href: "#services" },
                { label: "Publication", href: "#publication" },
                { label: "Contact Us", href: "#contact" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block text-white/90 transition hover:text-[#d5b06a]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex items-center gap-3 border-t border-white/15 pt-5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal("login");
                }}
                className="flex-1 rounded-full border border-white/30 py-2.5 text-sm font-bold text-white"
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal("register");
                }}
                className="flex-1 rounded-full border border-white bg-white/10 py-2.5 text-sm font-bold text-white"
              >
                Register
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
