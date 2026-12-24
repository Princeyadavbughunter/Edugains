"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { Reveal } from "./MotionPrimitives";

export function EnquirySection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="enquiry"
      className="relative overflow-hidden bg-[#2e323d] py-16 text-white sm:py-20 lg:py-24"
    >
      {/* Subtle decorative radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-[#447d7e]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-[#cdaa67]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1620px] px-4 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Title */}
          <Reveal direction="right" className="lg:col-span-5">
            <p className="text-[20px] font-bold text-[#cdaa67] sm:text-[24px]">
              Enquiry Form
            </p>
            <h2 className="mt-3 max-w-[540px] text-[36px] leading-[1.15] font-bold text-white sm:text-[48px] lg:text-[58px]">
              Let&apos;s Transform your Enterprise
            </h2>
          </Reveal>

          {/* Right Column: Form */}
          <Reveal direction="left" delay={120} className="lg:col-span-7">
            {submitted ? (
              <div className="animate-panel-swap rounded-[28px] border border-[#447d7e] bg-[#447d7e]/25 p-8 text-center shadow-2xl">
                <h3 className="text-2xl font-bold text-[#cdaa67]">
                  Enquiry Submitted
                </h3>
                <p className="mt-3 text-base text-white/90">
                  Thank you for contacting Edugains. Our senior treasury and
                  advisory specialists will reach out within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 cursor-pointer rounded-full bg-[#cdaa67] px-8 py-3 text-sm font-bold text-[#1d1d1d] transition-all duration-300 hover:scale-[1.03] hover:bg-[#d8b878]"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="mb-2.5 block text-[16px] font-bold text-white/55 sm:text-[18px]"
                    >
                      Full Name
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      required
                      placeholder="Please enter your full name"
                      className="h-[62px] w-full rounded-full border border-white/85 bg-transparent px-7 text-[16px] text-white transition-all duration-200 placeholder:text-white/50 focus:border-[#cdaa67] focus:shadow-[0_0_0_4px_rgba(205,170,103,0.18)] focus:outline-none sm:h-[68px] sm:text-[18px]"
                    />
                  </div>

                  {/* Email Address */}
                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="mb-2.5 block text-[16px] font-bold text-white/55 sm:text-[18px]"
                    >
                      Email Address
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      required
                      placeholder="Enter your email address"
                      className="h-[62px] w-full rounded-full border border-white/85 bg-transparent px-7 text-[16px] text-white transition-all duration-200 placeholder:text-white/50 focus:border-[#cdaa67] focus:shadow-[0_0_0_4px_rgba(205,170,103,0.18)] focus:outline-none sm:h-[68px] sm:text-[18px]"
                    />
                  </div>

                  {/* Industry / Business Sector */}
                  <div>
                    <label
                      htmlFor="enquiry-sector"
                      className="mb-2.5 block text-[16px] font-bold text-white/55 sm:text-[18px]"
                    >
                      Industry / Business Sector
                    </label>
                    <div className="relative">
                      <select
                        id="enquiry-sector"
                        defaultValue="Manufacturing"
                        className="h-[62px] w-full cursor-pointer appearance-none rounded-full border border-white/85 bg-[#2e323d] px-7 pr-14 text-[16px] text-white/85 transition-all duration-200 focus:border-[#cdaa67] focus:shadow-[0_0_0_4px_rgba(205,170,103,0.18)] focus:outline-none sm:h-[68px] sm:text-[18px]"
                      >
                        <option value="Manufacturing">Manufacturing</option>
                        <option value="Pharmaceuticals">Pharmaceuticals</option>
                        <option value="IT & Technology">IT &amp; Technology</option>
                        <option value="Textiles & Apparel">Textiles &amp; Apparel</option>
                        <option value="Import / Export">Import / Export</option>
                      </select>
                      <Image
                        src="/assets/chevron-down.png"
                        alt=""
                        width={24}
                        height={24}
                        className="pointer-events-none absolute top-1/2 right-6 h-6 w-6 -translate-y-1/2 object-contain"
                      />
                    </div>
                  </div>

                  {/* Annual Foreign Exchange Exposure */}
                  <div>
                    <label
                      htmlFor="enquiry-exposure"
                      className="mb-2.5 block text-[16px] font-bold text-white/55 sm:text-[18px]"
                    >
                      Annual Foreign Exchange Exposure
                    </label>
                    <div className="relative">
                      <select
                        id="enquiry-exposure"
                        defaultValue="USD 2–5 Million"
                        className="h-[62px] w-full cursor-pointer appearance-none rounded-full border border-white/85 bg-[#2e323d] px-7 pr-14 text-[16px] text-white/85 transition-all duration-200 focus:border-[#cdaa67] focus:shadow-[0_0_0_4px_rgba(205,170,103,0.18)] focus:outline-none sm:h-[68px] sm:text-[18px]"
                      >
                        <option value="USD 2–5 Million">USD 2–5 Million</option>
                        <option value="Under USD 2 Million">Under USD 2 Million</option>
                        <option value="USD 5–20 Million">USD 5–20 Million</option>
                        <option value="Above USD 20 Million">Above USD 20 Million</option>
                      </select>
                      <Image
                        src="/assets/chevron-down.png"
                        alt=""
                        width={24}
                        height={24}
                        className="pointer-events-none absolute top-1/2 right-6 h-6 w-6 -translate-y-1/2 object-contain"
                      />
                    </div>
                  </div>

                  {/* Major Transaction Currencies */}
                  <div>
                    <label
                      htmlFor="enquiry-currency"
                      className="mb-2.5 block text-[16px] font-bold text-white/55 sm:text-[18px]"
                    >
                      Major Transaction Currencies
                    </label>
                    <div className="relative">
                      <select
                        id="enquiry-currency"
                        defaultValue="USD"
                        className="h-[62px] w-full cursor-pointer appearance-none rounded-full border border-white/85 bg-[#2e323d] px-7 pr-14 text-[16px] text-white/85 transition-all duration-200 focus:border-[#cdaa67] focus:shadow-[0_0_0_4px_rgba(205,170,103,0.18)] focus:outline-none sm:h-[68px] sm:text-[18px]"
                      >
                        <option value="USD">USD</option>
                        <option value="EUR">EUR</option>
                        <option value="GBP">GBP</option>
                        <option value="JPY">JPY</option>
                        <option value="Multi-Currency">Multi-Currency</option>
                      </select>
                      <Image
                        src="/assets/chevron-down.png"
                        alt=""
                        width={24}
                        height={24}
                        className="pointer-events-none absolute top-1/2 right-6 h-6 w-6 -translate-y-1/2 object-contain"
                      />
                    </div>
                  </div>

                  {/* Services Required */}
                  <div>
                    <label
                      htmlFor="enquiry-service"
                      className="mb-2.5 block text-[16px] font-bold text-white/55 sm:text-[18px]"
                    >
                      Services Required
                    </label>
                    <div className="relative">
                      <select
                        id="enquiry-service"
                        defaultValue="Forex Advisory"
                        className="h-[62px] w-full cursor-pointer appearance-none rounded-full border border-white/85 bg-[#2e323d] px-7 pr-14 text-[16px] text-white/85 transition-all duration-200 focus:border-[#cdaa67] focus:shadow-[0_0_0_4px_rgba(205,170,103,0.18)] focus:outline-none sm:h-[68px] sm:text-[18px]"
                      >
                        <option value="Forex Advisory">Forex Advisory</option>
                        <option value="Trade Finance">Trade Finance &amp; Working Capital</option>
                        <option value="FEMA Compliance">FEMA &amp; Regulatory Compliance</option>
                        <option value="Banking Advisory">Banking &amp; Debt Advisory</option>
                        <option value="Wealth Oversight">Wealth Oversight</option>
                      </select>
                      <Image
                        src="/assets/chevron-down.png"
                        alt=""
                        width={24}
                        height={24}
                        className="pointer-events-none absolute top-1/2 right-6 h-6 w-6 -translate-y-1/2 object-contain"
                      />
                    </div>
                  </div>
                </div>

                {/* Consent Checkbox */}
                <label className="flex cursor-pointer items-start gap-3 text-[14px] text-white/60">
                  <input
                    type="checkbox"
                    required
                    className="mt-0.5 h-[15px] w-[15px] shrink-0 rounded-[4px] border border-[#1d1d1d] bg-[#d9d9d9] accent-[#cdaa67]"
                  />
                  <span>
                    I have read, understood &amp; accepted the Privacy Policy,
                    T&amp;C &amp; Disclaimer of this website.
                  </span>
                </label>

                {/* Gold Submit Pill */}
                <button
                  type="submit"
                  className="flex h-[62px] w-full cursor-pointer items-center justify-center rounded-full bg-[#cdaa67] text-[18px] font-bold text-[#1d1d1d] shadow-[0_12px_28px_rgba(205,170,103,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d8b878] hover:shadow-[0_16px_34px_rgba(205,170,103,0.38)] active:translate-y-0 sm:h-[70px]"
                >
                  Submit
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
