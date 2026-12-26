/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import {
  DESIGNER_PROFILE,
  type ProjectItem,
  type SectionKey,
} from './data/portfolioData';
import { HeroStage } from './components/HeroStage';
import { RedbookSection } from './components/RedbookSection';
import { ProjectSection } from './components/ProjectSection';
import { StorySection } from './components/StorySection';
import { InfoSection } from './components/InfoSection';
import { ProjectModal } from './components/ProjectModal';

const SECTION_LABELS: Record<Exclude<SectionKey, 'hero'>, string> = {
  redbook: 'REDBOOK',
  story: 'STORY',
  project: 'PROJECT',
  info: 'INFO',
};

export default function App() {
  const [view, setView] = useState<'hero' | 'portfolio'>('hero');
  const [activeSection, setActiveSection] = useState<Exclude<SectionKey, 'hero'>>('redbook');
  const [headerVisible, setHeaderVisible] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2400);
  }, []);

  const handleCopy = useCallback(
    async (text: string, label: string) => {
      try {
        await navigator.clipboard.writeText(text);
        showToast(`已复制${label}：${text}`);
      } catch {
        // Fallback copy for restricted iframe contexts
        const el = document.createElement('textarea');
        el.value = text;
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        try {
          document.execCommand('copy');
          showToast(`已复制${label}：${text}`);
        } catch {
          showToast(`请手动复制${label}：${text}`);
        } finally {
          document.body.removeChild(el);
        }
      }
    },
    [showToast]
  );

  const scrollToSection = useCallback((section: Exclude<SectionKey, 'hero'>) => {
    setActiveSection(section);
    requestAnimationFrame(() => {
      const target = document.getElementById(section);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }, []);

  const handleNavigateSection = useCallback(
    (section: Exclude<SectionKey, 'hero'>) => {
      if (view === 'hero') {
        setView('portfolio');
        setActiveSection(section);
        setHeaderVisible(false);
        window.setTimeout(() => {
          const target = document.getElementById(section);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 80);
      } else {
        scrollToSection(section);
      }
    },
    [scrollToSection, view]
  );

  const handleBackToHero = useCallback(() => {
    setHeaderVisible(false);
    setView('hero');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  // Track active section and reveal header only on upward scroll or upward mouse/touch exploration
  useEffect(() => {
    if (view !== 'portfolio') return;

    const sectionIds: Exclude<SectionKey, 'hero'>[] = ['redbook', 'story', 'project', 'info'];
    let lastScrollY = window.scrollY;
    let lastPointerY: number | null = null;
    let touchStartY: number | null = null;
    let hideByPointerTimer: number | null = null;

    const clearPointerTimer = () => {
      if (hideByPointerTimer !== null) {
        window.clearTimeout(hideByPointerTimer);
        hideByPointerTimer = null;
      }
    };

    const updateActiveSection = () => {
      const currentY = window.scrollY;
      const atBottom =
        window.innerHeight + currentY >= document.documentElement.scrollHeight - 40;
      if (atBottom) {
        setActiveSection('info');
        return;
      }

      const probeY = Math.min(260, window.innerHeight * 0.35);
      let next: Exclude<SectionKey, 'hero'> = 'redbook';
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.getBoundingClientRect().top <= probeY) {
          next = sectionIds[i];
          break;
        }
      }
      setActiveSection(next);
    };

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;

      updateActiveSection();

      if (delta < -4) {
        clearPointerTimer();
        setHeaderVisible(true);
      } else if (delta > 10) {
        clearPointerTimer();
        setHeaderVisible(false);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;

      const y = e.clientY;
      const prevY = lastPointerY;
      lastPointerY = y;

      // Keep bar open when hovering directly over the top edge / header zone
      if (y <= 80) {
        clearPointerTimer();
        updateActiveSection();
        setHeaderVisible(true);
        return;
      }

      // Reveal when user moves mouse clearly upward in the upper 60% of viewport
      if (prevY !== null && prevY - y >= 12 && y <= window.innerHeight * 0.6) {
        clearPointerTimer();
        updateActiveSection();
        setHeaderVisible(true);
        return;
      }

      // Gently tuck away when mouse drifts back downward away from the header zone
      if (prevY !== null && y - prevY >= 12 && y > 130) {
        clearPointerTimer();
        hideByPointerTimer = window.setTimeout(() => {
          setHeaderVisible(false);
        }, 280);
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        touchStartY = e.touches[0].clientY;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (touchStartY === null || e.touches.length === 0) return;
      const y = e.touches[0].clientY;
      const delta = y - touchStartY;

      // Dragging finger down (scrolling up) or touching near top edge reveals header
      if (delta > 16 || (touchStartY <= 96 && delta > 4)) {
        updateActiveSection();
        setHeaderVisible(true);
      } else if (delta < -20) {
        setHeaderVisible(false);
      }
    };

    const handleTouchEnd = () => {
      touchStartY = null;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      clearPointerTimer();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [view]);

  return (
    <div
      className={`min-h-[100dvh] transition-colors ${
        view === 'hero'
          ? 'bg-[#0e7438] text-[#F7F4ED]'
          : 'bg-[#F7F4ED] text-[#17201B]'
      }`}
    >
      {view === 'hero' ? (
        <HeroStage
          onNavigateSection={handleNavigateSection}
          onSelectProject={(project) => setSelectedProject(project)}
          onCopy={handleCopy}
        />
      ) : (
        <>
          {/* Auto-hiding Minimal Top Bar — outside transformed container so position: fixed pins to viewport in every section */}
          <header
            aria-hidden={!headerVisible}
            className={`fixed top-0 left-0 right-0 z-40 border-b border-[#DDD8CC]/90 bg-[#F7F4ED]/92 backdrop-blur-md transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              headerVisible
                ? 'translate-y-0 opacity-100 pointer-events-auto'
                : '-translate-y-full opacity-0 pointer-events-none'
            }`}
          >
            <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-6 sm:px-10">
              {/* Left: Active section label only */}
              <button
                key={activeSection}
                type="button"
                tabIndex={headerVisible ? 0 : -1}
                onClick={() => scrollToSection(activeSection)}
                className="font-mono text-xs sm:text-[13px] font-medium tracking-[0.16em] text-[#0E763B] whitespace-nowrap shrink-0 cursor-pointer transition-opacity hover:opacity-75 animate-page-fade"
              >
                {SECTION_LABELS[activeSection]}
              </button>

              {/* Right: Pill CLOSE button returning to Hero */}
              <button
                type="button"
                tabIndex={headerVisible ? 0 : -1}
                onClick={handleBackToHero}
                className="rounded-full bg-[#0E763B] px-3.5 sm:px-5 py-1.5 font-mono text-[10px] sm:text-[11px] font-medium tracking-[0.12em] text-[#F7F4ED] whitespace-nowrap shrink-0 transition-colors hover:bg-[#0B5A2D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E763B] cursor-pointer"
              >
                CLOSE
              </button>
            </div>
          </header>

          <div className="animate-page-fade min-h-[100svh] paper-grain">

          {/* Secondary Portfolio Opening Masthead */}
          <div className="mx-auto max-w-[1240px] border-b border-[#DDD8CC] px-6 py-12 sm:px-10 sm:py-16">
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-xs tracking-[0.14em] text-[#0E763B]">
                  {DESIGNER_PROFILE.positioning}
                </p>
                <h1 className="mt-3 font-serif text-4xl sm:text-6xl leading-[1.1] tracking-tight text-[#17201B]">
                  PORTFOLIO
                </h1>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#526058]">
                <span>{DESIGNER_PROFILE.school}</span>
                <span aria-hidden="true">·</span>
                <span>{DESIGNER_PROFILE.title}</span>
                <span aria-hidden="true">·</span>
                <span>{DESIGNER_PROFILE.city}</span>
              </div>
            </div>
          </div>

          <main>
            <RedbookSection
              onSelectProject={(project) => setSelectedProject(project)}
              onCopy={handleCopy}
            />
            <StorySection />
            <ProjectSection
              onSelectProject={(project) => setSelectedProject(project)}
            />
          </main>

          <InfoSection onBackToHero={handleBackToHero} onCopy={handleCopy} />
          </div>
        </>
      )}

      {/* Global Project Detail Modal (reachable from Hero flowers, Index, Redbook notes, and Project cards) */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(project) => setSelectedProject(project)}
        onJumpToInfo={() => handleNavigateSection('info')}
      />

      {/* Minimal Gallery Copy Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 flex items-center gap-2 bg-[#17201B] px-4 py-2.5 text-xs text-[#F7F4ED] shadow-[0_12px_32px_rgba(0,0,0,0.22)]"
        >
          <Check className="h-3.5 w-3.5 text-[#F7A6C8]" />
          <span className="whitespace-nowrap">{toast}</span>
        </div>
      )}
    </div>
  );
}
