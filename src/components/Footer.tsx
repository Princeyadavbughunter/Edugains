"use client";

import Image from "next/image";
import { Reveal } from "./MotionPrimitives";

const FOOTER_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Publications", href: "#publication" },
  { label: "Term Of Use", href: "#enquiry" },
  { label: "Privacy Policy", href: "#enquiry" },
];

export function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#f2f0ed] px-3 pb-4 sm:px-5 sm:pb-6 lg:px-[21px] lg:pb-8"
    >
      <Reveal className="mx-auto max-w-[1898px] rounded-[30px] bg-[#2e323d] px-6 py-12 text-white shadow-[0_20px_50px_-14px_rgba(18,22,30,0.45)] sm:px-12 lg:px-20 lg:py-16">
        {/* Top Row: Brand Info + 3 Teal Contact Cards */}
        <div className="flex flex-col gap-10 xl:flex-row xl:items-start xl:justify-between">
          {/* Brand Summary */}
          <div className="max-w-[320px] shrink-0">
            <p className="text-[30px] font-bold tracking-tight text-white sm:text-[32px]">
              Edugains
            </p>
            <p className="mt-5 text-[16px] leading-[1.55] tracking-[0.02em] text-white/85 sm:text-[18px]">
              Independent financial office delivering integrated Forex, Trade
              Finance, FEMA, Banking, and Wealth advisory.
            </p>
          </div>

          {/* 3 Teal Contact Cards */}
          <div className="grid flex-1 grid-cols-1 gap-5 md:grid-cols-3 xl:max-w-[1190px]">
            {/* Mail Us */}
            <div className="group flex min-h-[205px] flex-col justify-center rounded-[28px] bg-[#447d7e] p-7 shadow-[0_12px_28px_-6px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-1.5 hover:bg-[#4b898a] hover:shadow-[0_20px_38px_-8px_rgba(0,0,0,0.4)] sm:min-h-[227px] sm:px-9">
              <h3 className="text-[22px] font-bold text-[#cdaa67] sm:text-[24px]">
                Mail Us
              </h3>
              <div className="mt-5 flex items-center gap-4">
                <Image
                  src="/assets/icon-mail.svg"
                  alt=""
                  width={32}
                  height={32}
                  className="h-8 w-8 shrink-0 transition-transform duration-300 group-hover:scale-110"
                />
                <div className="min-w-0">
                  <a
                    href="mailto:edugains@domain.com"
                    className="block truncate text-[17px] leading-[1.5] text-[#f2f2f2] hover:underline sm:text-[18px]"
                  >
                    edugains@domain.com
                  </a>
                  <p className="text-[15px] leading-[1.5] text-white/50 sm:text-[16px]">
                    Reply with in one business day
                  </p>
                </div>
              </div>
            </div>

            {/* Call Us */}
            <div className="group flex min-h-[205px] flex-col justify-center rounded-[28px] bg-[#447d7e] p-7 shadow-[0_12px_28px_-6px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-1.5 hover:bg-[#4b898a] hover:shadow-[0_20px_38px_-8px_rgba(0,0,0,0.4)] sm:min-h-[227px] sm:px-9">
              <h3 className="text-[22px] font-bold text-[#cdaa67] sm:text-[24px]">
                Call Us
              </h3>
              <div className="mt-5 flex items-center gap-4">
                <Image
                  src="/assets/icon-call.svg"
                  alt=""
                  width={28}
                  height={28}
                  className="h-7 w-7 shrink-0 transition-transform duration-300 group-hover:scale-110"
                />
                <div className="text-[17px] leading-[1.5] text-[#f2f2f2] sm:text-[18px]">
                  <a href="tel:02261234717" className="block hover:underline">
                    022 61234717,
                  </a>
                  <a href="tel:+917977091117" className="block hover:underline">
                    +91 79 77091117
                  </a>
                </div>
              </div>
            </div>

            {/* Visit Us */}
            <div className="group flex min-h-[205px] flex-col justify-center rounded-[28px] bg-[#447d7e] p-7 shadow-[0_12px_28px_-6px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-1.5 hover:bg-[#4b898a] hover:shadow-[0_20px_38px_-8px_rgba(0,0,0,0.4)] sm:min-h-[227px] sm:px-8">
              <h3 className="text-[22px] font-bold text-[#cdaa67] sm:text-[24px]">
                Visit Us
              </h3>
              <div className="mt-5 flex items-start gap-4">
                <Image
                  src="/assets/icon-location.svg"
                  alt=""
                  width={22}
                  height={26}
                  className="mt-1 h-[26px] w-[22px] shrink-0 transition-transform duration-300 group-hover:scale-110"
                />
                <p className="text-[16px] leading-[1.5] text-[#f2f2f2] sm:text-[17px]">
                  204, Saurabh building, Andheri-Kurla Road, Andheri East,
                  Mumbai 400093
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Divider */}
        <div className="mt-12 border-t border-white/25 lg:mt-16" />

        {/* Bottom Links & Copyright */}
        <div className="mt-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-y-2"
          >
            {FOOTER_LINKS.map((link, idx) => (
              <div key={link.label} className="flex items-center">
                <a
                  href={link.href}
                  className="text-[16px] tracking-[0.02em] text-white/90 transition-colors hover:text-[#cdaa67] sm:text-[18px]"
                >
                  {link.label}
                </a>
                {idx < FOOTER_LINKS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="mx-4 inline-block h-[22px] w-[1px] bg-[#d5b06a]/80 sm:mx-6"
                  />
                )}
              </div>
            ))}
          </nav>

          <p className="text-[16px] font-bold tracking-[0.02em] text-white sm:text-[18px]">
            Copyright 2026 @Edugains All Right Reserved
          </p>
        </div>
      </Reveal>
    </footer>
  );
}
