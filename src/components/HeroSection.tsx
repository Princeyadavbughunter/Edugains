"use client";

import Image from "next/image";
import { HERO_PILLARS } from "@/data/edugains";
import { Navbar } from "./Navbar";
import type { ModalMode } from "./AuthCallModal";

interface HeroSectionProps {
  onOpenModal: (mode: Exclude<ModalMode, null>) => void;
}

export function HeroSection({ onOpenModal }: HeroSectionProps) {
  return (
    <section id="home" className="relative w-full overflow-hidden bg-[#303542]">
      <div className="relative w-full pb-14 sm:pb-16 lg:min-h-[960px] lg:pb-20">
        {/* Full-bleed Hero Background Image blended over #303542 and #737373 */}
        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              "linear-gradient(115deg, #303542 0%, #303542 42%, #737373 100%)",
          }}
        >
          <Image
            src="/assets/hero-bg.png"
            alt="Urban development and financial growth backdrop"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center mix-blend-multiply"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(95deg, rgba(48, 53, 66, 0.72) 0%, rgba(48, 53, 66, 0.34) 55%, rgba(115, 115, 115, 0.12) 100%)",
            }}
          />
        </div>

        {/* Floating Glass Pill Navbar */}
        <Navbar onOpenModal={onOpenModal} />

        {/* Hero Main Content aligned with Navbar wordmark */}
        <div className="relative z-10 mx-auto max-w-[1762px] px-4 pt-12 sm:px-8 sm:pt-16 lg:px-14 lg:pt-20">
          <div className="px-2 sm:px-10 lg:px-14">
            {/* Headline */}
            <h1 className="max-w-[960px] text-[36px] leading-[1.15] font-bold tracking-[-0.015em] text-white sm:text-[48px] lg:text-[58px]">
              The{" "}
              <span className="font-serif font-normal italic text-[#d5b06a]">
                Financial Office
              </span>{" "}
              <span className="font-semibold">
                for Promoters and Their Businesses
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-6 max-w-[940px] text-[16px] leading-[1.55] font-normal text-white/90 sm:mt-7 sm:text-[20px] lg:text-[22px]">
              We provide integrated advisory solutions across Forex, Trade
              Finance, FEMA, Banking, and Wealth advisory services. As an
              independent advisor, we help businesses optimize treasury
              decisions while helping promoters manage and preserve their
              personal wealth.
            </p>

            {/* Primary CTA Button */}
            <div className="mt-7 sm:mt-8">
              <button
                type="button"
                onClick={() => onOpenModal("call")}
                className="inline-flex h-[58px] min-w-[205px] cursor-pointer items-center justify-center rounded-full border border-white px-8 text-[17px] font-bold text-white transition-all hover:bg-white hover:text-[#303542] sm:h-[66px] sm:min-w-[217px] sm:text-[18px]"
              >
                Book a free call
              </button>
            </div>

            {/* Key Metric Cards ($10bn & 800+) */}
            <div className="mt-9 flex flex-col gap-5 sm:mt-10 sm:flex-row sm:gap-6">
              <div className="w-full rounded-[24px] bg-white/80 px-8 py-5 shadow-[4px_4px_25px_0px_rgba(0,0,0,0.25)] backdrop-blur-md sm:w-[440px]">
                <div className="font-display text-[46px] leading-none font-semibold text-[#cdaa67] sm:text-[56px]">
                  $10bn
                </div>
                <p className="mt-2.5 text-[16px] font-normal text-[#0e2338] sm:text-[18px]">
                  Transactions processed annually
                </p>
              </div>

              <div className="w-full rounded-[24px] bg-white/80 px-8 py-5 shadow-[4px_4px_25px_0px_rgba(0,0,0,0.25)] backdrop-blur-md sm:w-[440px]">
                <div className="text-[46px] leading-none font-semibold text-[#cdaa67] sm:text-[56px]">
                  800+
                </div>
                <p className="mt-2.5 text-[16px] font-normal text-[#0e2338] sm:text-[18px]">
                  Clients Served Across India
                </p>
              </div>
            </div>

            {/* 3 Teal Value Proposition Pills */}
            <div className="mt-7 flex flex-wrap items-center gap-4 sm:mt-8 sm:gap-6">
              {HERO_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="inline-flex h-[68px] min-w-[270px] items-center gap-4 rounded-[24px] bg-[#447d7e] px-4 pr-7 shadow-[4px_4px_25px_0px_rgba(0,0,0,0.25)] transition-transform duration-200 hover:-translate-y-0.5 sm:h-[74px] sm:min-w-[300px]"
                >
                  <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-white">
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
