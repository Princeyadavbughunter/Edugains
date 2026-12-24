"use client";

import { JOURNEY_MILESTONES, JOURNEY_STATS } from "@/data/edugains";
import { CountUp, Reveal } from "./MotionPrimitives";

function renderAnimatedStat(value: string) {
  if (value === "$10bn") return <CountUp target={10} prefix="$" suffix="bn" />;
  const numeric = parseInt(value, 10);
  if (!Number.isNaN(numeric) && value.endsWith("+")) {
    return <CountUp target={numeric} suffix="+" />;
  }
  return value;
}

export function JourneySection() {
  return (
    <section
      id="about"
      className="bg-[#e8e5df] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1620px] px-4 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Heading + 2x2 Stats Cards */}
          <div className="lg:col-span-5">
            <Reveal direction="up">
              <h2 className="font-display text-[38px] leading-tight font-bold text-[#2e3b44] sm:text-[50px] lg:text-[60px]">
                Our Journey
              </h2>
              <p className="mt-2.5 max-w-[540px] text-[17px] leading-[1.3] text-[#2e323d] sm:text-[21px] lg:text-[24px]">
                A decade of trust, growth, and financial expertise.
              </p>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2">
              {JOURNEY_STATS.map((stat, index) => (
                <Reveal
                  key={stat.value}
                  delay={index * 90}
                  direction="scale"
                >
                  <div className="flex min-h-[205px] flex-col items-center justify-center rounded-[24px] border border-white/80 bg-[#f9f8f6] px-6 py-7 text-center shadow-[0_14px_32px_-8px_rgba(0,0,0,0.18),0_4px_10px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_40px_-10px_rgba(0,0,0,0.24)] sm:min-h-[223px]">
                    <div className="text-[48px] leading-none font-bold text-[#cdaa67] sm:text-[58px]">
                      {renderAnimatedStat(stat.value)}
                    </div>
                    <div className="mt-4 text-[17px] leading-snug text-[#2e323d] sm:text-[19px]">
                      {stat.lines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right Column: Vertical Timeline + 6 Milestone Cards */}
          <div className="relative lg:col-span-7 lg:pl-6">
            {/* Vertical Timeline Line */}
            <div
              aria-hidden="true"
              className="absolute top-12 bottom-12 left-[14px] w-[3px] rounded-full sm:left-[18px]"
              style={{
                background:
                  "linear-gradient(180deg, #447d7e 0%, #cdaa67 24%, #447d7e 50%, #447d7e 100%)",
              }}
            />

            <div className="space-y-6 sm:space-y-7">
              {JOURNEY_MILESTONES.map((item, index) => (
                <Reveal
                  key={item.year}
                  delay={index * 95}
                  direction="left"
                  className="relative flex items-center pl-11 sm:pl-14"
                >
                  {/* Timeline Node Dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-[6px] h-[18px] w-[18px] rounded-full border-[3px] border-[#e8e5df] sm:left-[9px] sm:h-[20px] sm:w-[20px] ${
                      item.highlighted
                        ? "animate-node-pulse bg-[#cdaa67]"
                        : "bg-[#447d7e]"
                    }`}
                  />

                  {/* Milestone Card */}
                  <div
                    className={`w-full max-w-[540px] rounded-[24px] px-7 py-5 shadow-[0_12px_28px_-6px_rgba(0,0,0,0.18),0_4px_10px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_38px_-8px_rgba(0,0,0,0.24)] ${
                      item.highlighted
                        ? "bg-[#447d7e] shadow-[0_16px_34px_-8px_rgba(68,125,126,0.45)]"
                        : "border border-white/80 bg-[#f9f8f6]"
                    } ${item.offsetRight ? "xl:ml-14" : ""}`}
                  >
                    <div className="text-[28px] leading-tight font-bold text-[#cdaa67] sm:text-[34px]">
                      {item.year}
                    </div>
                    <p
                      className={`mt-1 text-[15px] leading-[1.4] sm:text-[16px] ${
                        item.highlighted ? "text-white" : "text-[#0e2338]"
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
