"use client";

import { useState } from "react";
import {
  CASE_STUDIES,
  CASE_STUDY_FILTERS,
  type CaseStudyItem,
} from "@/data/edugains";
import { Reveal } from "./MotionPrimitives";

export function CaseStudySection() {
  const [selectedFilter, setSelectedFilter] = useState<string>("All");
  const [activeStudy, setActiveStudy] = useState<CaseStudyItem | null>(null);

  const visibleStudies =
    selectedFilter === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === selectedFilter);

  const displayStudies =
    visibleStudies.length > 0 ? visibleStudies : CASE_STUDIES;

  return (
    <section
      id="publication"
      className="bg-[#f2f0ed] pt-8 pb-20 sm:pb-24 lg:pb-28"
    >
      <div className="mx-auto max-w-[1620px] px-4 sm:px-8 lg:px-14">
        {/* Heading */}
        <Reveal className="mx-auto max-w-[922px] text-center">
          <h2 className="font-display text-[38px] leading-tight font-bold text-[#2e3b44] sm:text-[52px] lg:text-[64px]">
            Case Study
          </h2>
          <p className="mt-2.5 text-[17px] leading-[1.3] text-[#2e323d] sm:text-[21px] lg:text-[24px]">
            Real results through strategic financial solutions.
          </p>
        </Reveal>

        {/* Category Filter Pills */}
        <Reveal
          delay={80}
          className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:mt-12 sm:gap-5"
        >
          {CASE_STUDY_FILTERS.map((filter) => {
            const isActive = selectedFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setSelectedFilter(filter)}
                className={`h-[46px] min-w-[125px] cursor-pointer rounded-full border px-5 text-[16px] font-bold transition-all duration-300 sm:h-[48px] sm:min-w-[155px] sm:text-[18px] ${
                  isActive
                    ? "scale-[1.03] border-[#447d7e] bg-[#447d7e] text-white shadow-[0_10px_22px_-6px_rgba(68,125,126,0.45)]"
                    : "border-[#2e3b44] bg-white text-[#2e3b44] shadow-xs hover:-translate-y-0.5 hover:border-[#447d7e] hover:text-[#447d7e]"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </Reveal>

        {/* 4-Card Grid */}
        <div
          key={selectedFilter}
          className="animate-panel-swap mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 xl:grid-cols-4"
        >
          {displayStudies.map((study, index) => (
            <Reveal
              key={study.id}
              delay={index * 75}
              className="flex flex-col"
            >
              <article className="group flex h-full flex-col">
                {/* White Card Surface with Topic Badge */}
                <div className="relative flex h-[340px] w-full flex-col justify-between overflow-hidden rounded-[30px] border border-white bg-white p-6 shadow-[0_14px_34px_-10px_rgba(46,50,61,0.12),0_4px_12px_rgba(0,0,0,0.04)] transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-[0_24px_46px_-12px_rgba(46,50,61,0.18)] sm:h-[400px] lg:h-[430px]">
                  {/* Subtle decorative architectural chart lines */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-45 transition-transform duration-500 group-hover:scale-105"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 85% 20%, rgba(205,170,103,0.14), transparent 55%), radial-gradient(circle at 15% 85%, rgba(68,125,126,0.1), transparent 50%)",
                    }}
                  />

                  <div className="relative z-10">
                    <span className="inline-flex h-[32px] min-w-[96px] items-center justify-center rounded-[21.5px] bg-[#cdaa67] px-4 text-[16px] font-bold text-white shadow-xs">
                      {study.topic}
                    </span>
                  </div>

                  <div className="relative z-10 flex items-center justify-between text-xs font-medium tracking-wider text-[#2e323d]/45 uppercase">
                    <span>{study.category}</span>
                    <span>Edugains Research</span>
                  </div>
                </div>

                {/* Card Copy + Read More */}
                <div className="mt-7 flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="text-[24px] leading-[1.2] font-bold text-[#2e323d] transition-colors duration-200 group-hover:text-[#447d7e] sm:text-[28px]">
                      {study.title}
                    </h3>
                    <p className="mt-4 text-[16px] leading-[1.45] text-[#2d2b2e] sm:text-[18px]">
                      {study.summary}
                    </p>
                  </div>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => setActiveStudy(study)}
                      className="inline-flex h-[60px] w-[205px] cursor-pointer items-center justify-center rounded-full border border-[#2d2b2e] text-[17px] font-bold text-[#2d2b2e] transition-all duration-300 hover:scale-[1.03] hover:bg-[#2d2b2e] hover:text-white active:scale-[0.98] sm:h-[68px] sm:w-[217px] sm:text-[18px]"
                    >
                      Read more
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Case Study Reader Modal */}
      {activeStudy && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setActiveStudy(null)}
        >
          <div
            className="animate-modal-in w-full max-w-xl rounded-[28px] bg-white p-8 text-[#2e323d] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex h-[32px] items-center rounded-full bg-[#cdaa67] px-4 text-sm font-bold text-white">
                {activeStudy.topic} · {activeStudy.category}
              </span>
              <button
                type="button"
                onClick={() => setActiveStudy(null)}
                aria-label="Close case study"
                className="cursor-pointer rounded-full border border-[#2e323d]/20 p-2 text-[#2e323d]/70 transition hover:bg-[#f2f0ed]"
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
            <h3 className="mt-5 text-2xl font-bold text-[#2e323d]">
              {activeStudy.title}
            </h3>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-[#2d2b2e]">
              <p>{activeStudy.summary}</p>
              {activeStudy.details.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
