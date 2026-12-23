"use client";

import { useState } from "react";
import {
  CASE_STUDIES,
  CASE_STUDY_FILTERS,
  type CaseStudyItem,
} from "@/data/edugains";

export function CaseStudySection() {
  const [selectedFilter, setSelectedFilter] = useState<string>("All");
  const [activeStudy, setActiveStudy] = useState<CaseStudyItem | null>(null);

  const visibleStudies =
    selectedFilter === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === selectedFilter);

  return (
    <section
      id="publication"
      className="bg-[#f2f0ed] pt-8 pb-20 sm:pb-24 lg:pb-28"
    >
      <div className="mx-auto max-w-[1620px] px-4 sm:px-8 lg:px-14">
        {/* Heading */}
        <div className="mx-auto max-w-[922px] text-center">
          <h2 className="font-display text-[38px] leading-tight font-bold text-[#2e3b44] sm:text-[52px] lg:text-[64px]">
            Case Study
          </h2>
          <p className="mt-2.5 text-[17px] leading-[1.3] text-[#2e323d] sm:text-[21px] lg:text-[24px]">
            Real results through strategic financial solutions.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:mt-12 sm:gap-5">
          {CASE_STUDY_FILTERS.map((filter) => {
            const isActive = selectedFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setSelectedFilter(filter)}
                className={`h-[46px] min-w-[125px] cursor-pointer rounded-full border px-5 text-[16px] font-bold transition-all sm:h-[48px] sm:min-w-[155px] sm:text-[18px] ${
                  isActive
                    ? "border-[#447d7e] bg-[#447d7e] text-white"
                    : "border-[#2e3b44] bg-white text-[#2e3b44] hover:border-[#447d7e] hover:text-[#447d7e]"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* 4-Card Grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 xl:grid-cols-4">
          {(visibleStudies.length > 0 ? visibleStudies : CASE_STUDIES).map(
            (study) => (
              <article key={study.id} className="flex flex-col">
                {/* White Card Surface with Topic Badge */}
                <div className="relative flex h-[340px] w-full flex-col justify-between overflow-hidden rounded-[30px] bg-white p-6 shadow-xs sm:h-[400px] lg:h-[430px]">
                  <div>
                    <span className="inline-flex h-[32px] min-w-[96px] items-center justify-center rounded-[21.5px] bg-[#cdaa67] px-4 text-[16px] font-bold text-white">
                      {study.topic}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-medium tracking-wider text-[#2e323d]/40 uppercase">
                    <span>{study.category}</span>
                    <span>Edugains Research</span>
                  </div>
                </div>

                {/* Card Copy + Read More */}
                <div className="mt-7 flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="text-[24px] leading-[1.2] font-bold text-[#2e323d] sm:text-[28px]">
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
                      className="inline-flex h-[60px] w-[205px] cursor-pointer items-center justify-center rounded-full border border-[#2d2b2e] text-[17px] font-bold text-[#2d2b2e] transition-all hover:bg-[#2d2b2e] hover:text-white sm:h-[68px] sm:w-[217px] sm:text-[18px]"
                    >
                      Read more
                    </button>
                  </div>
                </div>
              </article>
            )
          )}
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
            className="w-full max-w-xl rounded-[28px] bg-white p-8 text-[#2e323d] shadow-2xl"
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
                className="cursor-pointer rounded-full border border-[#2e323d]/20 p-2 text-[#2e323d]/70 hover:bg-[#f2f0ed]"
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
