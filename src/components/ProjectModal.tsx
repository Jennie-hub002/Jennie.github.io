import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onJumpToInfo: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onSelectProject,
  onJumpToInfo,
}) => {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIdx = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#092817]/72 p-3 sm:p-6 backdrop-blur-[4px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-in relative flex max-h-[92svh] w-full max-w-[960px] flex-col overflow-hidden bg-[#FCFBF8] text-[#17201B] shadow-[0_32px_90px_rgba(4,28,14,0.42)]"
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between border-b border-[#E4DFD5] bg-[#FCFBF8] px-6 py-4 sm:px-8 shrink-0">
          <div className="flex items-center gap-3 text-xs text-[#526058]">
            <span className="font-mono font-medium text-[#0E763B] tabular-nums">
              {project.index}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.categoryLabel}</span>
            <span className="hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span className="hidden sm:inline font-mono tabular-nums">
              {project.period}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="关闭项目详情"
            className="inline-flex h-8 w-8 items-center justify-center text-[#17201B] transition-colors hover:bg-[#EFEAE0] cursor-pointer"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Scrollable Case Study Content */}
        <div className="overflow-y-auto">
          <div className="aspect-[16/9] w-full bg-[#EFEAE0]">
            <ProjectArtwork variant={project.artworkVariant} className="h-full w-full" />
          </div>

          <div className="p-6 sm:p-10">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
              {/* Main Narrative */}
              <div className="md:col-span-8">
                <h2
                  id="modal-project-title"
                  className="font-serif text-3xl sm:text-4xl leading-[1.18] text-[#17201B] whitespace-pre-line"
                >
                  {project.modalTitle ?? project.title}
                </h2>
                <p className="mt-2 text-sm font-medium text-[#0E763B]">
                  {project.subtitle}
                </p>

                <p className="mt-6 text-[15px] leading-[1.85] text-[#3B4740]">
                  {project.summary}
                </p>

                {/* Highlights */}
                <div className="mt-8 border-t border-[#E4DFD5] pt-6">
                  <h3 className="text-xs font-mono tracking-[0.12em] text-[#0E763B]">
                    核心职责与成果
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#3B4740]">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#C61A18] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Process Steps */}
                <div className="mt-8 border-t border-[#E4DFD5] pt-6">
                  <h3 className="text-xs font-mono tracking-[0.12em] text-[#0E763B]">
                    推进过程
                  </h3>
                  <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {project.process.map((p, idx) => (
                      <div key={p.step} className="bg-[#F6F2EA] p-4">
                        <div className="flex items-baseline gap-2">
                          <span className="font-mono text-[11px] text-[#C61A18] tabular-nums">
                            0{idx + 1}
                          </span>
                          <span className="text-sm font-medium text-[#17201B]">
                            {p.step}
                          </span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[#526058]">
                          {p.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Metadata Sidebar */}
              <div className="space-y-6 md:col-span-4 md:border-l md:border-[#E4DFD5] md:pl-8">
                <div>
                  <div className="text-[11px] font-mono text-[#738079]">项目成果</div>
                  <div className="mt-1 text-sm font-medium text-[#C61A18]">
                    {project.outcome}
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-mono text-[#738079]">担任角色</div>
                  <div className="mt-1 text-sm text-[#17201B]">{project.role}</div>
                </div>

                <div>
                  <div className="text-[11px] font-mono text-[#738079]">时间 / 地点</div>
                  <div className="mt-1 text-sm text-[#17201B] font-mono tabular-nums">
                    {project.period}
                  </div>
                  <div className="mt-0.5 text-xs text-[#526058]">{project.location}</div>
                </div>

                <div>
                  <div className="text-[11px] font-mono text-[#738079]">交付内容</div>
                  <ul className="mt-2 space-y-1.5 text-xs text-[#3B4740]">
                    {project.deliverables.map((d) => (
                      <li key={d}>· {d}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="text-[11px] font-mono text-[#738079]">工具媒介</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#3B4740]">
                    {project.tools.join(' · ')}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onJumpToInfo();
                  }}
                  className="w-full bg-[#0E763B] px-4 py-2.5 text-xs font-medium text-[#F7F4ED] transition-colors hover:bg-[#0B5A2D] cursor-pointer"
                >
                  咨询类似项目合作
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Prev / Next Switcher */}
        <div className="flex items-center justify-between border-t border-[#E4DFD5] bg-[#F7F4ED] px-6 py-3.5 sm:px-8 shrink-0">
          <button
            type="button"
            onClick={() => onSelectProject(prevProject)}
            className="inline-flex items-center gap-2 text-xs text-[#17201B] transition-colors hover:text-[#0E763B] cursor-pointer truncate max-w-[44%]"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">
              {prevProject.index} {prevProject.title}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            className="inline-flex items-center gap-2 text-xs text-[#17201B] transition-colors hover:text-[#0E763B] cursor-pointer truncate max-w-[44%]"
          >
            <span className="truncate">
              {nextProject.index} {nextProject.title}
            </span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
};
