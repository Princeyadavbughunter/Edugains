"use client";

import type { ModalMode } from "./AuthCallModal";

interface FeeSectionProps {
  onOpenModal: (mode: Exclude<ModalMode, null>) => void;
}

export function FeeSection({ onOpenModal }: FeeSectionProps) {
  return (
    <section id="fee" className="bg-[#f2f0ed] py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[1620px] px-4 sm:px-8 lg:px-14">
        {/* Section Heading */}
        <div className="mx-auto max-w-[1150px] text-center">
          <h2 className="font-display text-[38px] leading-tight font-bold text-[#303542] sm:text-[52px] lg:text-[64px]">
            Fee
          </h2>
          <p className="mt-2.5 text-[17px] leading-[1.3] text-[#2e323d] sm:text-[21px] lg:text-[24px]">
            Only Pay for the Profits You Make
          </p>
        </div>

        {/* Two Fee Cards */}
        <div className="mt-12 grid grid-cols-1 gap-7 lg:mt-16 lg:grid-cols-2 lg:gap-10">
          {/* Light Card: Variable Fee */}
          <div className="flex min-h-[430px] flex-col justify-between rounded-[36px] bg-white p-8 shadow-[4px_4px_16px_0px_rgba(0,0,0,0.22)] sm:rounded-[40px] sm:p-11 lg:min-h-[500px] lg:p-12">
            <div>
              <p className="text-[16px] font-semibold tracking-wide text-[#447d7e] uppercase sm:text-[18px]">
                Profit Sharing Plan
              </p>
              <h3 className="mt-1.5 text-[32px] leading-tight font-semibold text-[#cdaa67] sm:text-[36px]">
                Variable Fee
              </h3>

              <div className="mt-10 space-y-5 text-[18px] leading-[1.5] text-black/90 sm:mt-12 sm:text-[21px] lg:text-[23px]">
                <p>
                  Edugains charges in the range of 20% to 30% of profits as fees
                  for the Edugains Strategy.
                </p>
                <p>We charge fees on the same profit only once.</p>
              </div>
            </div>

            <div className="mt-10">
              <button
                type="button"
                onClick={() => onOpenModal("call")}
                className="flex h-[60px] w-full max-w-[463px] cursor-pointer items-center justify-center rounded-full border border-black text-[17px] font-bold text-black transition-all hover:bg-black hover:text-white sm:h-[68px] sm:text-[18px]"
              >
                Get a free call
              </button>
            </div>
          </div>

          {/* Dark Card: Fixed Fee */}
          <div className="flex min-h-[430px] flex-col justify-between rounded-[36px] bg-[#303542] p-8 shadow-[4px_4px_16px_0px_rgba(0,0,0,0.22)] sm:rounded-[40px] sm:p-11 lg:min-h-[500px] lg:p-12">
            <div>
              <p className="text-[16px] font-semibold tracking-wide text-white uppercase sm:text-[18px]">
                Fixed Engagement Plan
              </p>
              <h3 className="mt-1.5 text-[32px] leading-tight font-semibold text-[#cdaa67] sm:text-[36px]">
                Fixed Fee
              </h3>

              <p className="mt-10 text-[18px] leading-[1.5] text-white/95 sm:mt-12 sm:text-[21px] lg:text-[23px]">
                Pay a standard fixed fee depending upon the scope of work -
                ideal for clients who prefer cost certainty over a profit-linked
                structure.
              </p>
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
