import React from 'react';
import {
  CAPABILITY_CARDS,
  DESIGNER_PROFILE,
} from '../data/portfolioData';

export const StorySection: React.FC = () => {
  return (
    <section
      id="story"
      className="w-full border-t border-[#DDD8CC] bg-[#EFEAE0]/55"
      aria-labelledby="story-heading"
    >
      <div className="mx-auto w-full max-w-[1240px] px-6 py-20 sm:px-10 sm:py-28">
        {/* 01. PERSONAL EXPERIENCE / 个人经历 block */}
        <div className="pb-20 border-b border-[#DDD8CC]">
          <div className="max-w-4xl">
            <p className="font-mono text-xs tracking-[0.14em] text-[#0E763B]">
              01.PERSONAL EXPERIENCE/个人经历
            </p>
            <h2
              id="story-heading"
              className="mt-4 font-serif text-2xl sm:text-[32px] leading-[1.38] tracking-tight text-[#17201B] text-balance"
            >
              以建筑为空间起点，以视觉为表达语言，持续探索形式、感知与视觉叙事之间的联系。
              <span className="mt-3 block font-serif text-base sm:text-lg font-normal leading-[1.55] tracking-normal text-[#526058]">
                With architecture as my spatial foundation and visual language as my means of expression, I explore the connections between form, perception, and visual storytelling.
              </span>
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Education Timeline */}
            <div className="lg:col-span-5">
              <h3 className="text-sm font-medium tracking-wide text-[#17201B]">
                教育背景
              </h3>
              <div className="mt-4 space-y-5">
                {DESIGNER_PROFILE.education.map((edu) => (
                  <div
                    key={edu.period}
                    className="flex flex-col gap-1 border-b border-[#DDD8CC]/80 pb-4"
                  >
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <p className="text-[15px] font-medium text-[#17201B]">
                        {edu.school} · {edu.degree}
                      </p>
                      <span className="font-mono text-xs text-[#526058] tabular-nums whitespace-nowrap shrink-0">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#526058] whitespace-pre-line">
                      {edu.note}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[#526058]">
                <span>英语 CET-6 可作为工作语言</span>
                <span aria-hidden="true">·</span>
                <span>普通话一级乙等</span>
              </div>
            </div>

            {/* Work / Internship Experience — matching 教育背景 hierarchy and typography */}
            <div className="lg:col-span-7">
              <h3 className="text-sm font-medium tracking-wide text-[#17201B]">
                工作经历
              </h3>
              <div className="mt-4 space-y-5">
                {DESIGNER_PROFILE.internships.map((item) => (
                  <div
                    key={item.company}
                    className="flex flex-col gap-1 border-b border-[#DDD8CC]/80 pb-4 last:border-b-0 last:pb-0"
                  >
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                      <p className="text-[15px] font-medium text-[#17201B]">
                        {item.company} · {item.role}
                      </p>
                      <span className="font-mono text-xs text-[#526058] tabular-nums whitespace-nowrap shrink-0">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#526058] whitespace-pre-line">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* STORY / 个人优势 */}
        <div className="mt-20 max-w-3xl">
          <p className="font-mono text-xs tracking-[0.14em] text-[#0E763B]">
            02. STORY / 个人优势
          </p>
          <h3 className="mt-4 font-serif text-3xl sm:text-5xl leading-[1.18] tracking-tight text-[#17201B] text-balance">
            感性的美学判断，配合建筑学训练赋予的理性落地能力。
          </h3>
          <p className="mt-5 text-[15px] leading-[1.85] text-[#526058]">
            我关注的不只是单张视觉画面是否好看，而是设计如何在品牌语境、空间尺度和真实制作流程中被清晰地表达、传递与记住。
          </p>
        </div>

        {/* 2×2 Editorial Capability Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CAPABILITY_CARDS.map((card) => (
            <article
              key={card.index}
              className="flex flex-col justify-between bg-[#FCFBF8] p-7 sm:p-9 border border-[#E2DDD2] transition-colors duration-200 hover:border-[#0E763B]/40"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-xs tracking-[0.12em] text-[#0E763B] tabular-nums">
                    {card.index} · {card.question}
                  </span>
                </div>

                <h4 className="mt-4 font-serif text-2xl leading-snug text-[#17201B]">
                  {card.title}
                </h4>

                <p className="mt-4 text-sm leading-[1.82] text-[#526058]">
                  {card.description}
                </p>
              </div>

              <div className="mt-8 border-t border-[#E8E3D9] pt-5">
                <p className="text-xs font-medium text-[#17201B]">
                  {card.proof}
                </p>
                <p className="mt-2 text-xs text-[#6B7871]">
                  {card.methods.join(' · ')}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Tools & Medium Matrix */}
        <div className="mt-16 border-t border-[#DDD8CC] pt-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {DESIGNER_PROFILE.skillGroups.map((group) => (
              <div key={group.title}>
                <h4 className="font-mono text-xs tracking-[0.1em] text-[#0E763B]">
                  {group.title}
                </h4>
                <p className="mt-3 text-sm leading-[1.9] text-[#17201B] whitespace-pre-line">
                  {group.displayText ?? group.items.join(' / ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
