"use client";

import { useState, type FormEvent } from "react";

export type ModalMode = "call" | "login" | "register" | null;

interface AuthCallModalProps {
  mode: ModalMode;
  onClose: () => void;
}

export function AuthCallModal({ mode, onClose }: AuthCallModalProps) {
  const [submitted, setSubmitted] = useState(false);

  if (!mode) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-modal-in w-full max-w-md rounded-[28px] border border-white/15 bg-[#2e323d] p-7 text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-[#cdaa67] uppercase">
              EDUGAINS
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold">
              {mode === "call" && "Book a Free Advisory Call"}
              {mode === "login" && "Client Portal Login"}
              {mode === "register" && "Register with Edugains"}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="cursor-pointer rounded-full border border-white/25 p-2 text-white/75 transition hover:bg-white/10 hover:text-white"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 rounded-2xl border border-[#447d7e] bg-[#447d7e]/25 p-5 text-sm leading-relaxed text-white">
            {mode === "call"
              ? "Thank you! Our advisory desk will reach out within one business day to schedule your call."
              : "Submitted successfully. Our onboarding team will verify your portal credentials shortly."}
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="mt-4 w-full cursor-pointer rounded-full bg-[#cdaa67] py-2.5 text-sm font-bold text-[#1d1d1d] transition hover:bg-[#d8b87a]"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode !== "login" && (
              <div>
                <label className="mb-1.5 block text-xs font-bold text-white/70">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Please enter your full name"
                  className="w-full rounded-full border border-white/50 bg-transparent px-5 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#cdaa67] focus:outline-none"
                />
              </div>
            )}
            <div>
              <label className="mb-1.5 block text-xs font-bold text-white/70">
                Email Address
              </label>
              <input
                type="email"
                required
                placeholder="name@company.com"
                className="w-full rounded-full border border-white/50 bg-transparent px-5 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#cdaa67] focus:outline-none"
              />
            </div>
            {mode === "call" ? (
              <div>
                <label className="mb-1.5 block text-xs font-bold text-white/70">
                  Services Required
                </label>
                <select className="w-full rounded-full border border-white/50 bg-[#2e323d] px-5 py-3 text-sm text-white focus:border-[#cdaa67] focus:outline-none">
                  <option>Forex Advisory</option>
                  <option>Trade Finance &amp; Working Capital</option>
                  <option>FEMA &amp; Regulatory Compliance</option>
                  <option>Banking &amp; Debt Advisory</option>
                  <option>Wealth Oversight</option>
                </select>
              </div>
            ) : (
              <div>
                <label className="mb-1.5 block text-xs font-bold text-white/70">
                  Password
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full rounded-full border border-white/50 bg-transparent px-5 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#cdaa67] focus:outline-none"
                />
              </div>
            )}
            <button
              type="submit"
              className="mt-2 w-full cursor-pointer rounded-full bg-[#cdaa67] py-3.5 text-sm font-bold text-[#1d1d1d] transition hover:bg-[#d8b87a]"
            >
              {mode === "call" && "Submit"}
              {mode === "login" && "Login"}
              {mode === "register" && "Register"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
