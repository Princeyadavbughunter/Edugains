"use client";

import { Reveal } from "./MotionPrimitives";
import type { ModalMode } from "./AuthCallModal";

interface FeeSectionProps {
  onOpenModal: (mode: Exclude<ModalMode, null>) => void;
}

export function FeeSection({ onOpenModal }: FeeSectionProps) {
  return (
    <section id="fee" className="bg-[#f2f0ed] py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[1620px] px-4 sm:px-8 lg:px-14">
        {/* Section Heading */}
        <Reveal className="mx-auto max-w-[1150px] text-center">
          <h2 className="font-display text-[38px] leading-tight font-bold text-[#303542] sm:text-[52px] lg:text-[64px]">
            Fee
          </h2>
          <p className="mt-2.5 text-[17px] leading-[1.3] text-[#2e323d] sm:text-[21px] lg:text-[24px]">
            Only Pay for the Profits You Make
          </p>
        </Reveal>

        {/* Two Fee Cards */}
        <div className="mt-12 grid grid-cols-1 gap-7 lg:mt-16 lg:grid-cols-2 lg:gap-10">
          {/* Light Card: Variable Fee */}
          <Reveal direction="right" delay={80}>
            <div className="flex h-full min-h-[430px] flex-col justify-between rounded-[36px] border border-white/80 bg-white p-8 shadow-[0_18px_42px_-12px_rgba(46,50,61,0.18),0_4px_14px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_54px_-14px_rgba(46,50,61,0.24)] sm:rounded-[40px] sm:p-11 lg:min-h-[500px] lg:p-12">
              <div>
                <p className="text-[16px] font-semibold tracking-wide text-[#447d7e] uppercase sm:text-[18px]">
                  Profit Sharing Plan
                </p>
                <h3 className="mt-1.5 text-[32px] leading-tight font-semibold text-[#cdaa67] sm:text-[36px]">
                  Variable Fee
                </h3>

                <div className="mt-10 space-y-5 text-[18px] leading-[1.5] text-black/90 sm:mt-12 sm:text-[21px] lg:text-[23px]">
                  <p>
                    Edugains charges in the range of 20% to 30% of profits as
                    fees for the Edugains Strategy.
                  </p>
                  <p>We charge fees on the same profit only once.</p>
                </div>
              </div>

              <div className="mt-10">
                <button
                  type="button"
                  onClick={() => onOpenModal("call")}
                  className="group flex h-[60px] w-full max-w-[463px] cursor-pointer items-center justify-center gap-2.5 rounded-full border border-black text-[17px] font-bold text-black transition-all duration-300 hover:scale-[1.02] hover:bg-black hover:text-white active:scale-[0.98] sm:h-[68px] sm:text-[18px]"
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

          {/* Dark Card: Fixed Fee */}
          <Reveal direction="left" delay={160}>
            <div className="relative flex h-full min-h-[430px] flex-col justify-between overflow-hidden rounded-[36px] border border-white/10 bg-[#303542] p-8 shadow-[0_22px_50px_-12px_rgba(18,22,30,0.42),0_6px_18px_rgba(0,0,0,0.14)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_62px_-14px_rgba(18,22,30,0.52)] sm:rounded-[40px] sm:p-11 lg:min-h-[500px] lg:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -bottom-20 h-60 w-60 rounded-full bg-[#cdaa67]/10 blur-3xl"
              />

              <div className="relative z-10">
                <p className="text-[16px] font-semibold tracking-wide text-white uppercase sm:text-[18px]">
                  Fixed Engagement Plan
                </p>
                <h3 className="mt-1.5 text-[32px] leading-tight font-semibold text-[#cdaa67] sm:text-[36px]">
                  Fixed Fee
                </h3>

                <p className="mt-10 text-[18px] leading-[1.5] text-white/95 sm:mt-12 sm:text-[21px] lg:text-[23px]">
                  Pay a standard fixed fee depending upon the scope of work -
                  ideal for clients who prefer cost certainty over a
                  profit-linked structure.
                </p>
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
