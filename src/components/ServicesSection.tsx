"use client";

import { useState } from "react";
import Image from "next/image";
import { SERVICES } from "@/data/edugains";
import { Reveal } from "./MotionPrimitives";
import type { ModalMode } from "./AuthCallModal";

interface ServicesSectionProps {
  onOpenModal: (mode: Exclude<ModalMode, null>) => void;
}

export function ServicesSection({ onOpenModal }: ServicesSectionProps) {
  const [activeId, setActiveId] = useState<string>(SERVICES[0].id);
  const activeService =
    SERVICES.find((service) => service.id === activeId) ?? SERVICES[0];

  return (
    <section
      id="services"
      className="bg-[#f2f0ed] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1620px] px-4 sm:px-8 lg:px-14">
        {/* Section Heading */}
        <Reveal className="mx-auto max-w-[1150px] text-center">
          <h2 className="font-display text-[38px] leading-tight font-bold text-[#303542] sm:text-[52px] lg:text-[64px]">
            Our Services
          </h2>
          <p className="mt-2.5 text-[17px] leading-[1.3] text-[#2e323d] sm:text-[21px] lg:text-[24px]">
            Smart financial solutions that drive growth and reduce risk.
          </p>
        </Reveal>

        {/* Two-Column Service Tabs + Detail Card */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: 5 Service Selectors with layered shadows */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-6">
            {SERVICES.map((service, index) => {
              const isActive = service.id === activeService.id;
              return (
                <Reveal key={service.id} delay={index * 75} direction="right">
                  <button
                    type="button"
                    onClick={() => setActiveId(service.id)}
                    className={`group flex min-h-[82px] w-full cursor-pointer items-center justify-between gap-4 rounded-[24px] px-6 py-4 text-left transition-all duration-300 sm:min-h-[88px] sm:px-8 ${
                      isActive
                        ? "translate-x-1 bg-[#447d7e] font-bold text-white shadow-[0_18px_36px_-10px_rgba(68,125,126,0.55),0_6px_16px_rgba(0,0,0,0.14)]"
                        : "border border-white/80 bg-white/85 font-normal text-[#313644] shadow-[0_10px_28px_-6px_rgba(46,50,61,0.14),0_3px_10px_rgba(46,50,61,0.06)] hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_16px_34px_-8px_rgba(46,50,61,0.2),0_4px_12px_rgba(46,50,61,0.08)]"
                    }`}
                  >
                    <div className="flex items-center gap-5">
                      <Image
                        src={service.icon}
                        alt=""
                        width={48}
                        height={48}
                        className={`h-11 w-11 shrink-0 object-contain transition-transform duration-300 group-hover:scale-110 sm:h-12 sm:w-12 ${
                          isActive ? "brightness-0 invert" : ""
                        }`}
                      />
                      <span className="text-[18px] leading-snug sm:text-[22px] lg:text-[23px]">
                        {service.title}
                      </span>
                    </div>
                    <svg
                      className={`h-5 w-5 shrink-0 transition-all duration-300 ${
                        isActive
                          ? "translate-x-0 text-[#cdaa67] opacity-100"
                          : "-translate-x-2 text-[#447d7e] opacity-0 group-hover:translate-x-0 group-hover:opacity-80"
                      }`}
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
                </Reveal>
              );
            })}
          </div>

          {/* Right Column: Active Service Detail Card */}
          <Reveal direction="left" delay={120} className="lg:col-span-6">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[36px] border border-white/10 bg-[#303542] p-8 shadow-[0_26px_58px_-14px_rgba(18,22,30,0.48),0_10px_24px_rgba(0,0,0,0.16)] sm:rounded-[40px] sm:p-11 lg:min-h-[520px] lg:p-12">
              {/* Subtle ambient glow inside detail card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#cdaa67]/12 blur-3xl"
              />

              <div key={activeService.id} className="animate-panel-swap relative z-10">
                <span className="inline-block rounded-full border border-[#cdaa67]/40 bg-[#cdaa67]/10 px-4 py-1 text-xs font-semibold tracking-[0.12em] text-[#cdaa67] uppercase">
                  Advisory Practice
                </span>
                <h3 className="mt-4 max-w-[540px] text-[26px] leading-[1.2] font-semibold text-[#cdaa67] sm:text-[32px] lg:text-[36px]">
                  {activeService.title}
                </h3>

                <div className="mt-7 space-y-5 text-[17px] leading-[1.5] text-white/95 sm:mt-8 sm:text-[20px] lg:text-[22px]">
                  <p>{activeService.lead}</p>
                  {activeService.body.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="relative z-10 mt-10">
                <button
                  type="button"
                  onClick={() => onOpenModal("call")}
                  className="group flex h-[60px] w-full max-w-[463px] cursor-pointer items-center justify-center gap-2.5 rounded-full border border-white text-[17px] font-bold text-white transition-all duration-300 hover:scale-[1.02] hover:bg-white hover:text-[#303542] active:scale-[0.98] sm:h-[68px] sm:text-[18px]"
                >
                  <span>Get a free call</span>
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
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
