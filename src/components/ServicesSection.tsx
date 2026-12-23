"use client";

import { useState } from "react";
import Image from "next/image";
import { SERVICES } from "@/data/edugains";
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
        <div className="mx-auto max-w-[1150px] text-center">
          <h2 className="font-display text-[38px] leading-tight font-bold text-[#303542] sm:text-[52px] lg:text-[64px]">
            Our Services
          </h2>
          <p className="mt-2.5 text-[17px] leading-[1.3] text-[#2e323d] sm:text-[21px] lg:text-[24px]">
            Smart financial solutions that drive growth and reduce risk.
          </p>
        </div>

        {/* Two-Column Service Tabs + Detail Card */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: 5 Service Selectors */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-6">
            {SERVICES.map((service) => {
              const isActive = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveId(service.id)}
                  className={`flex min-h-[82px] w-full cursor-pointer items-center gap-5 rounded-[24px] px-6 py-4 text-left transition-all sm:min-h-[88px] sm:px-8 ${
                    isActive
                      ? "bg-[#447d7e] font-bold text-white shadow-md"
                      : "bg-white/55 font-normal text-[#313644] hover:bg-white/85"
                  }`}
                >
                  <Image
                    src={service.icon}
                    alt=""
                    width={48}
                    height={48}
                    className={`h-11 w-11 shrink-0 object-contain sm:h-12 sm:w-12 ${
                      isActive ? "brightness-0 invert" : ""
                    }`}
                  />
                  <span className="text-[18px] leading-snug sm:text-[22px] lg:text-[23px]">
                    {service.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Active Service Detail Card */}
          <div className="flex flex-col justify-between rounded-[36px] bg-[#303542] p-8 shadow-lg sm:rounded-[40px] sm:p-11 lg:col-span-6 lg:min-h-[520px] lg:p-12">
            <div>
              <h3 className="max-w-[540px] text-[26px] leading-[1.2] font-semibold text-[#cdaa67] sm:text-[32px] lg:text-[36px]">
                {activeService.title}
              </h3>

              <div className="mt-7 space-y-5 text-[17px] leading-[1.5] text-white/95 sm:mt-8 sm:text-[20px] lg:text-[22px]">
                <p>{activeService.lead}</p>
                {activeService.body.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <button
                type="button"
                onClick={() => onOpenModal("call")}
                className="flex h-[60px] w-full max-w-[463px] cursor-pointer items-center justify-center rounded-full border border-white text-[17px] font-bold text-white transition-all hover:bg-white hover:text-[#303542] sm:h-[68px] sm:text-[18px]"
              >
                Get a free call
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
