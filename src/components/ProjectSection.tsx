import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_OPTIONS: { key: ProjectCategory; label: string }[] = [
  { key: 'all', label: '全部作品' },
  { key: 'concept', label: '概念与空间' },
  { key: 'exhibition', label: '展览主视觉' },
  { key: 'packaging', label: '品牌包装' },
  { key: 'editorial', label: '视觉运营' },
];

export const ProjectSection: React.FC<ProjectSectionProps> = ({
  onSelectProject,
}) => {
  const [filter, setFilter] = useState<ProjectCategory>('all');

  const visibleProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="project"
      className="mx-auto w-full max-w-[1240px] border-t border-[#DDD8CC] px-6 py-20 sm:px-10 sm:py-28"
      aria-labelledby="project-heading"
    >
      {/* Header & Functional Filter Bar */}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs tracking-[0.14em] text-[#0E763B]">
            03. PROJECT / 精选项目
          </p>
          <h2
            id="project-heading"
            className="mt-4 font-serif text-3xl sm:text-5xl tracking-tight text-[#17201B] text-balance"
          >
            从概念推演到实物落地的视觉档案
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="项目分类筛选"
          className="flex flex-wrap items-center gap-1 bg-[#EFEAE0] p-1"
        >
          {FILTER_OPTIONS.map((opt) => {
            const active = filter === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(opt.key)}
                className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#FCFBF8] text-[#0E763B] shadow-[0_1px_4px_rgba(23,32,27,0.06)]'
                    : 'text-[#526058] hover:text-[#17201B]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Large Gallery Project Cards */}
      <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
        {visibleProjects.map((project, idx) => {
          const isLeadFeatured = filter === 'all' && idx === 0;
          return (
            <article
              key={project.id}
              onClick={() => onSelectProject(project)}
              className={`group cursor-pointer ${
                isLeadFeatured ? 'md:col-span-2' : ''
              }`}
            >
              {/* Artwork Frame */}
              <div
                className={`relative overflow-hidden bg-[#EFEAE0] ${
                  isLeadFeatured ? 'aspect-[16/9]' : 'aspect-[4/3]'
                }`}
              >
                <ProjectArtwork
                  variant={project.artworkVariant}
                  className={
                    project.artworkVariant === 'wood' ||
                    project.artworkVariant === 'packaging' ||
                    project.artworkVariant === 'lightstar' ||
                    project.artworkVariant === 'onecity' ||
                    project.artworkVariant === 'goa'
                      ? 'h-full w-full'
                      : 'h-full w-full transition-transform duration-500 ease-gallery group-hover:scale-[1.03]'
                  }
                />
                {project.artworkVariant !== 'wood' &&
                  project.artworkVariant !== 'packaging' &&
                  project.artworkVariant !== 'lightstar' &&
                  project.artworkVariant !== 'onecity' &&
                  project.artworkVariant !== 'goa' && (
                    <div className="pointer-events-none absolute inset-0 bg-[#0B3B20]/0 transition-colors duration-300 group-hover:bg-[#0B3B20]/10" />
                  )}
              </div>

              {/* Clean Unboxed Typographic Metadata */}
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between border-b border-[#DDD8CC] pb-6">
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#526058]">
                    <span className="font-mono text-[#0E763B] tabular-nums">
                      {project.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{project.period}</span>
                  </div>

                  <h3 className="mt-2 font-serif text-2xl sm:text-[28px] leading-snug text-[#17201B] transition-colors group-hover:text-[#0E763B] whitespace-pre-line">
                    {project.modalTitle ?? project.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#526058]">
                    {project.subtitle}
                  </p>
                </div>

                <div className="flex shrink-0 flex-row items-center justify-between gap-4 sm:flex-col sm:items-end">
                  <span className="text-xs font-medium text-[#C61A18]">
                    {project.outcome}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#17201B] transition-transform duration-200 group-hover:translate-x-1">
                    查看详情
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#0E763B]" />
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
