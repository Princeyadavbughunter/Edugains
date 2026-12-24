"use client";

import Image from "next/image";
import { HERO_PILLARS } from "@/data/edugains";
import { CountUp } from "./MotionPrimitives";
import { Navbar } from "./Navbar";
import type { ModalMode } from "./AuthCallModal";

interface HeroSectionProps {
  onOpenModal: (mode: Exclude<ModalMode, null>) => void;
}

export function HeroSection({ onOpenModal }: HeroSectionProps) {
  return (
    <section id="home" className="relative w-full overflow-hidden bg-[#303542]">
      <div className="relative w-full pb-14 sm:pb-16 lg:min-h-[960px] lg:pb-20">
        {/* Full-bleed Hero Background Image over pure #303542 (matching Figma Mask group) */}
        <div className="pointer-events-none absolute inset-0 z-0 bg-[#303542]">
          <Image
            src="/assets/hero-bg.png"
            alt="Urban development and financial growth backdrop"
            fill
            priority
            sizes="100vw"
            className="animate-hero-bg object-cover object-center mix-blend-multiply"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(95deg, rgba(24, 27, 35, 0.45) 0%, rgba(48, 53, 66, 0.15) 55%, rgba(48, 53, 66, 0) 100%)",
            }}
          />
        </div>

        {/* Floating Glass Pill Navbar */}
        <Navbar onOpenModal={onOpenModal} />

        {/* Hero Main Content aligned with Navbar wordmark */}
        <div className="relative z-10 mx-auto max-w-[1762px] px-4 pt-12 sm:px-8 sm:pt-16 lg:px-14 lg:pt-20">
          <div className="px-2 sm:px-10 lg:px-14">
            {/* Headline */}
            <h1
              className="animate-hero-enter max-w-[960px] text-[36px] leading-[1.15] font-bold tracking-[-0.015em] text-white sm:text-[48px] lg:text-[58px]"
              style={{ animationDelay: "80ms" }}
            >
              The{" "}
              <span className="font-serif font-normal italic text-[#d5b06a]">
                Financial Office
              </span>{" "}
              <span className="font-semibold">
                for Promoters and Their Businesses
              </span>
            </h1>

            {/* Subtitle */}
            <p
              className="animate-hero-enter mt-6 max-w-[940px] text-[16px] leading-[1.55] font-normal text-white/90 sm:mt-7 sm:text-[20px] lg:text-[22px]"
              style={{ animationDelay: "180ms" }}
            >
              We provide integrated advisory solutions across Forex, Trade
              Finance, FEMA, Banking, and Wealth advisory services. As an
              independent advisor, we help businesses optimize treasury
              decisions while helping promoters manage and preserve their
              personal wealth.
            </p>

            {/* Primary CTA Button */}
            <div
              className="animate-hero-enter mt-7 sm:mt-8"
              style={{ animationDelay: "280ms" }}
            >
              <button
                type="button"
                onClick={() => onOpenModal("call")}
                className="group inline-flex h-[58px] min-w-[205px] cursor-pointer items-center justify-center gap-2.5 rounded-full border border-white px-8 text-[17px] font-bold text-white shadow-[0_8px_24px_rgba(0,0,0,0.22)] transition-all duration-300 hover:scale-[1.03] hover:bg-white hover:text-[#303542] active:scale-[0.98] sm:h-[66px] sm:min-w-[217px] sm:text-[18px]"
              >
                <span>Book a free call</span>
                <svg
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </div>

            {/* Key Metric Cards ($10bn & 800+) */}
            <div
              className="animate-hero-enter mt-9 flex flex-col gap-5 sm:mt-10 sm:flex-row sm:gap-6"
              style={{ animationDelay: "380ms" }}
            >
              <div className="w-full rounded-[24px] border border-white/40 bg-white/80 px-8 py-5 shadow-[4px_4px_25px_0px_rgba(0,0,0,0.25)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:bg-white/92 hover:shadow-[0_18px_36px_rgba(0,0,0,0.3)] sm:w-[440px]">
                <div className="font-display text-[46px] leading-none font-semibold text-[#cdaa67] sm:text-[56px]">
                  <CountUp target={10} prefix="$" suffix="bn" />
                </div>
                <p className="mt-2.5 text-[16px] font-normal text-[#0e2338] sm:text-[18px]">
                  Transactions processed annually
                </p>
              </div>

              <div className="w-full rounded-[24px] border border-white/40 bg-white/80 px-8 py-5 shadow-[4px_4px_25px_0px_rgba(0,0,0,0.25)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:bg-white/92 hover:shadow-[0_18px_36px_rgba(0,0,0,0.3)] sm:w-[440px]">
                <div className="text-[46px] leading-none font-semibold text-[#cdaa67] sm:text-[56px]">
                  <CountUp target={800} suffix="+" />
                </div>
                <p className="mt-2.5 text-[16px] font-normal text-[#0e2338] sm:text-[18px]">
                  Clients Served Across India
                </p>
              </div>
            </div>

            {/* 3 Teal Value Proposition Pills */}
            <div
              className="animate-hero-enter mt-7 flex flex-wrap items-center gap-4 sm:mt-8 sm:gap-6"
              style={{ animationDelay: "480ms" }}
            >
              {HERO_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="group inline-flex h-[68px] min-w-[270px] items-center gap-4 rounded-[24px] border border-white/10 bg-[#447d7e] px-4 pr-7 shadow-[4px_4px_25px_0px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#4b898a] hover:shadow-[0_16px_32px_rgba(0,0,0,0.32)] sm:h-[74px] sm:min-w-[300px]"
                >
                  <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-white transition-transform duration-300 group-hover:scale-110">
                    <Image
                      src={pillar.icon}
                      alt={pillar.title}
                      width={29}
                      height={29}
                      className="h-[29px] w-[29px] object-contain"
                    />
                  </span>
                  <span className="text-[17px] font-normal text-white sm:text-[18px]">
                    {pillar.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
