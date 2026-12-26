import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  Copy,
  ExternalLink,
  Heart,
  Share2,
} from 'lucide-react';
import {
  DESIGNER_PROFILE,
  HERO_ARTWORK_SRC,
  PROJECTS,
  REDBOOK_NOTES,
  type ProjectItem,
  type RedbookNote,
} from '../data/portfolioData';
import { RedbookCoverArt } from './ProjectArtwork';

interface RedbookSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onCopy: (text: string, label: string) => void;
}

type PhoneTab = 'notes' | 'skills';

interface BatteryLike {
  level: number;
  charging: boolean;
  addEventListener: (type: string, listener: () => void) => void;
  removeEventListener: (type: string, listener: () => void) => void;
}

function formatTimeForZone(timeZone: string): string {
  try {
    return new Intl.DateTimeFormat('zh-CN', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).format(new Date());
  } catch {
    return new Intl.DateTimeFormat('zh-CN', {
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).format(new Date());
  }
}

export const RedbookSection: React.FC<RedbookSectionProps> = ({
  onSelectProject,
  onCopy,
}) => {
  const [activeTab, setActiveTab] = useState<PhoneTab>('notes');
  const [selectedNote, setSelectedNote] = useState<RedbookNote | null>(null);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const [timeZone, setTimeZone] = useState<string>(() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Shanghai';
    } catch {
      return 'Asia/Shanghai';
    }
  });
  const [currentTime, setCurrentTime] = useState<string>(() =>
    formatTimeForZone(
      (() => {
        try {
          return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Shanghai';
        } catch {
          return 'Asia/Shanghai';
        }
      })()
    )
  );
  const [batteryLevel, setBatteryLevel] = useState<number>(0.86);

  // Detect IP-based timezone with graceful fallback to local device timezone
  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 5000);

    fetch('https://ipwho.is/?fields=success,timezone', {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { success?: boolean; timezone?: { id?: string } } | null) => {
        const ipZone = data?.success ? data.timezone?.id : undefined;
        if (ipZone) {
          setTimeZone(ipZone);
          setCurrentTime(formatTimeForZone(ipZone));
        }
      })
      .catch(() => {
        // Keep device timezone silently when offline or blocked
      })
      .finally(() => {
        window.clearTimeout(timeoutId);
      });

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  // Keep status bar clock ticking accurately in real time
  useEffect(() => {
    setCurrentTime(formatTimeForZone(timeZone));
    const timer = window.setInterval(() => {
      setCurrentTime(formatTimeForZone(timeZone));
    }, 15000);
    return () => window.clearInterval(timer);
  }, [timeZone]);

  // Read live battery level when supported by browser
  useEffect(() => {
    const nav = navigator as Navigator & { getBattery?: () => Promise<BatteryLike> };
    if (typeof nav.getBattery !== 'function') return;

    let batteryObj: BatteryLike | null = null;
    let active = true;
    const syncBattery = () => {
      if (batteryObj && active) {
        setBatteryLevel(Math.max(0.08, Math.min(1, batteryObj.level)));
      }
    };

    nav
      .getBattery()
      .then((b) => {
        if (!active) return;
        batteryObj = b;
        syncBattery();
        b.addEventListener('levelchange', syncBattery);
      })
      .catch(() => {
        // Keep clean default battery level when unavailable
      });

    return () => {
      active = false;
      batteryObj?.removeEventListener('levelchange', syncBattery);
    };
  }, []);

  const toggleLike = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSave = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setSavedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const openLinkedProject = (projectId?: string) => {
    if (!projectId) return;
    const found = PROJECTS.find((p) => p.id === projectId);
    if (found) onSelectProject(found);
  };

  return (
    <section
      id="redbook"
      className="mx-auto flex w-full max-w-[1240px] flex-col items-center justify-center px-6 py-20 sm:px-10 sm:py-24"
      aria-label="小红书互动界面"
    >
      {/* Centered iPhone 15 Pro / 16 Mockup — exact 393:852 screen aspect ratio */}
      <div className="relative w-full max-w-[328px]">
        {/* Physical side hardware buttons (left: Action + Volume Up + Volume Down) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-[2.5px] top-[16%] h-[4.2%] w-[3px] rounded-l-sm bg-gradient-to-b from-[#4B4F4C] via-[#282B29] to-[#4B4F4C]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-[2.5px] top-[23%] h-[7.2%] w-[3px] rounded-l-sm bg-gradient-to-b from-[#4B4F4C] via-[#282B29] to-[#4B4F4C]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-[2.5px] top-[31.8%] h-[7.2%] w-[3px] rounded-l-sm bg-gradient-to-b from-[#4B4F4C] via-[#282B29] to-[#4B4F4C]"
        />
        {/* Physical side hardware button (right: single Side/Power button) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-[2.5px] top-[25%] h-[11%] w-[3px] rounded-r-sm bg-gradient-to-b from-[#4B4F4C] via-[#282B29] to-[#4B4F4C]"
        />

        {/* Titanium Outer Chassis (outer radius 48px = inner radius 41px + 7px bezel) */}
        <div className="relative rounded-[48px] bg-gradient-to-br from-[#3A3E3B] via-[#171A18] to-[#2C302D] p-[7px] shadow-[0_30px_76px_rgba(11,59,32,0.18),0_2px_8px_rgba(0,0,0,0.12)] ring-1 ring-inset ring-white/15">
          {/* Inner Display Bezel & Screen — locked strictly to iPhone 15 Pro / 16 (393:852) ratio */}
          <div className="relative aspect-[393/852] w-full overflow-hidden rounded-[41px] bg-[#FCFBF8] ring-1 ring-inset ring-black/60">
            <div className="absolute inset-0 flex flex-col">
            {/* iPhone Status Bar — exact horizontal midline alignment */}
            <div className="relative z-20 grid h-[44px] shrink-0 grid-cols-[1fr_auto_1fr] items-center bg-[#FCFBF8] px-3.5 text-[#17201B] select-none">
              {/* Left: Real-time clock synced to IP timezone */}
              <div className="flex items-center justify-center pr-1">
                <span
                  className="font-sans text-[13.5px] font-semibold leading-none tracking-[-0.02em] tabular-nums"
                  title={timeZone}
                >
                  {currentTime}
                </span>
              </div>

              {/* Center: Compact Dynamic Island */}
              <div
                aria-hidden="true"
                className="relative flex h-[26px] w-[90px] items-center justify-end rounded-full bg-[#090A09] px-2.5 shadow-[inset_0_0_0_0.5px_rgba(255,255,255,0.08)]"
              >
                {/* Optical front camera lens ring */}
                <span className="relative flex h-[11px] w-[11px] items-center justify-center rounded-full bg-[#11151E] ring-[0.75px] ring-white/10">
                  <span className="h-[4px] w-[4px] rounded-full bg-[#243B6B]/70" />
                  <span className="absolute top-[2px] left-[2.5px] h-[1.5px] w-[1.5px] rounded-full bg-white/40" />
                </span>
              </div>

              {/* Right: Cellular Signal, Wi-Fi, Battery — midline aligned */}
              <div
                aria-hidden="true"
                className="flex items-center justify-center gap-[5px] pl-1 text-[#17201B]"
              >
                {/* Cellular Signal (4 rounded ascending bars) */}
                <svg
                  width="15"
                  height="11"
                  viewBox="0 0 15 11"
                  fill="none"
                  className="block shrink-0"
                >
                  <rect x="0" y="7" width="2.7" height="4" rx="1" fill="currentColor" />
                  <rect x="4" y="5" width="2.7" height="6" rx="1" fill="currentColor" />
                  <rect x="8" y="2.5" width="2.7" height="8.5" rx="1" fill="currentColor" />
                  <rect x="12" y="0" width="2.7" height="11" rx="1" fill="currentColor" />
                </svg>

                {/* Wi-Fi */}
                <svg
                  width="15"
                  height="11"
                  viewBox="0 0 16 12"
                  fill="none"
                  className="block shrink-0"
                >
                  <path
                    d="M1.2 4.1C5.1 0.8 10.9 0.8 14.8 4.1"
                    stroke="currentColor"
                    strokeWidth="1.65"
                    strokeLinecap="round"
                  />
                  <path
                    d="M3.8 6.8C6.3 4.7 9.7 4.7 12.2 6.8"
                    stroke="currentColor"
                    strokeWidth="1.65"
                    strokeLinecap="round"
                  />
                  <circle cx="8" cy="9.9" r="1.45" fill="currentColor" />
                </svg>

                {/* Battery */}
                <svg
                  width="24"
                  height="11"
                  viewBox="0 0 25 12"
                  fill="none"
                  className="block shrink-0"
                >
                  <rect
                    x="0.75"
                    y="1"
                    width="20.5"
                    height="10"
                    rx="3"
                    stroke="currentColor"
                    strokeOpacity="0.45"
                    strokeWidth="1.2"
                  />
                  <rect
                    x="2.6"
                    y="2.8"
                    width={Math.max(2, Math.round(16.8 * batteryLevel * 10) / 10)}
                    height="6.4"
                    rx="1.6"
                    fill="currentColor"
                  />
                  <path
                    d="M22.8 4.2V7.8C23.65 7.45 24.2 6.78 24.2 6C24.2 5.22 23.65 4.55 22.8 4.2Z"
                    fill="currentColor"
                    fillOpacity="0.45"
                  />
                </svg>
              </div>
            </div>

            {/* Phone Screen Content */}
            <div className="phone-scroll min-h-0 flex-1 overflow-y-auto bg-[#F8F6F1]">
          {selectedNote ? (
            /* Inside Note Detail View */
            <div className="min-h-full bg-[#FCFBF8]">
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#EAE5DA] bg-[#FCFBF8]/95 px-4 py-3 backdrop-blur-sm">
                <button
                  type="button"
                  onClick={() => setSelectedNote(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#17201B] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                  返回
                </button>
                <a
                  href={DESIGNER_PROFILE.redbookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                >
                  <img
                    src={HERO_ARTWORK_SRC}
                    alt="江书妍头像"
                    referrerPolicy="no-referrer"
                    className="h-6 w-6 rounded-full object-cover object-top"
                  />
                  <span className="text-xs font-medium text-[#17201B]">
                    {DESIGNER_PROFILE.name}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => onCopy(DESIGNER_PROFILE.redbookUrl, '小红书主页链接')}
                  className="p-1 text-[#526058] hover:text-[#17201B] cursor-pointer"
                  aria-label="复制小红书主页链接"
                >
                  <Share2 className="h-4 w-4" />
                </button>
              </div>

              <RedbookCoverArt
                variant={selectedNote.coverVariant}
                className="aspect-[4/3] w-full"
              />

              <div className="p-5">
                <p className="text-[11px] font-mono text-[#0E763B]">
                  {selectedNote.tag} · {selectedNote.date} · {selectedNote.location}
                </p>
                <h4 className="mt-2 font-serif text-xl font-medium leading-snug text-[#17201B]">
                  {selectedNote.title}
                </h4>

                <div className="mt-4 space-y-3 text-[13.5px] leading-[1.78] text-[#3B4740]">
                  {selectedNote.content.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>

                <div className="mt-5 border-t border-[#EAE5DA] pt-4 space-y-2">
                  {selectedNote.highlights.map((h) => (
                    <div key={h} className="flex items-center gap-2 text-xs text-[#0E763B]">
                      <span aria-hidden="true">·</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                {selectedNote.linkedProjectId && (
                  <button
                    type="button"
                    onClick={() => openLinkedProject(selectedNote.linkedProjectId)}
                    className="mt-5 flex w-full items-center justify-center gap-2 bg-[#0E763B] px-4 py-2.5 text-xs font-medium text-[#F7F4ED] transition-colors hover:bg-[#0B5A2D] cursor-pointer"
                  >
                    查看完整项目详情
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                )}

                <a
                  href={DESIGNER_PROFILE.redbookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 flex w-full items-center justify-center gap-1.5 border border-[#DDD8CC] px-4 py-2 text-xs text-[#526058] transition-colors hover:border-[#C61A18] hover:text-[#C61A18]"
                >
                  前往小红书主页查看更多
                  <ExternalLink className="h-3 w-3" />
                </a>

                {/* Note Action Bar */}
                <div className="mt-6 flex items-center justify-between border-t border-[#EAE5DA] pt-4 text-xs text-[#526058]">
                  <div className="flex items-center gap-5">
                    <button
                      type="button"
                      onClick={(e) => toggleLike(selectedNote.id, e)}
                      className={`inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                        likedIds[selectedNote.id] ? 'text-[#C61A18]' : 'hover:text-[#17201B]'
                      }`}
                    >
                      <Heart
                        className="h-4 w-4"
                        fill={likedIds[selectedNote.id] ? 'currentColor' : 'none'}
                      />
                      <span className="tabular-nums">
                        {selectedNote.likes + (likedIds[selectedNote.id] ? 1 : 0)}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => toggleSave(selectedNote.id, e)}
                      className={`inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                        savedIds[selectedNote.id] ? 'text-[#0E763B]' : 'hover:text-[#17201B]'
                      }`}
                    >
                      <Bookmark
                        className="h-4 w-4"
                        fill={savedIds[selectedNote.id] ? 'currentColor' : 'none'}
                      />
                      <span className="tabular-nums">
                        {selectedNote.collected + (savedIds[selectedNote.id] ? 1 : 0)}
                      </span>
                    </button>
                  </div>
                  <span className="text-[11px] font-mono">小红书互动笔记</span>
                </div>
              </div>
            </div>
          ) : (
            /* Xiaohongshu Profile Overview */
            <div>
              {/* Emerald Art Banner Header */}
              <div className="relative bg-[#0E763B] px-5 pt-5 pb-6 text-[#F7F4ED] overflow-hidden">
                <div className="pointer-events-none absolute inset-0 riso-grain opacity-35" />
                <div className="relative z-10 flex items-center gap-4">
                  <img
                    src={HERO_ARTWORK_SRC}
                    alt="江书妍头像"
                    referrerPolicy="no-referrer"
                    className="h-18 w-18 rounded-full border-2 border-[#F7F4ED]/80 object-cover object-top shrink-0"
                  />
                  <div className="min-w-0">
                    <h3 className="font-serif text-xl font-medium tracking-wide">
                      {DESIGNER_PROFILE.name}
                    </h3>
                    <p className="mt-0.5 font-mono text-[11px] text-[#F7F4ED]/78">
                      小红书 ID：{DESIGNER_PROFILE.redbookId}
                    </p>
                    <p className="mt-1 text-[11px] text-[#F7A6C8]">
                      {DESIGNER_PROFILE.school} · {DESIGNER_PROFILE.title}
                    </p>
                  </div>
                </div>

                <p className="relative z-10 mt-4 text-xs leading-relaxed text-[#F7F4ED]/90">
                  {DESIGNER_PROFILE.bioShort}
                </p>

                <div className="relative z-10 mt-5 flex items-center justify-between gap-2.5">
                  <div className="flex items-start gap-4 text-center">
                    <div>
                      <div className="font-mono text-sm font-medium tabular-nums">3w+</div>
                      <div className="text-[10px] leading-[1.35] text-[#F7F4ED]/70 whitespace-nowrap">礼盒销量</div>
                    </div>
                    <div>
                      <div className="font-mono text-sm font-medium tabular-nums">40+</div>
                      <div className="text-[10px] leading-[1.35] text-[#F7F4ED]/70 whitespace-nowrap">筹办活动</div>
                    </div>
                    <div>
                      <div className="font-mono text-sm font-medium tabular-nums">1.5w+</div>
                      <div className="text-[10px] leading-[1.35] text-[#F7F4ED]/70 whitespace-nowrap">单篇阅读</div>
                    </div>
                  </div>

                  {/* Direct link to real Xiaohongshu account */}
                  <a
                    href={DESIGNER_PROFILE.redbookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-[#C61A18] px-3.5 py-1.5 text-xs font-medium text-[#FCFBF8] transition-colors hover:bg-[#a91513] whitespace-nowrap shrink-0"
                  >
                    访问主页
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {/* Interactive Tab Bar */}
              <div className="sticky top-0 z-10 flex items-center justify-around border-b border-[#E7E2D8] bg-[#FCFBF8] px-4">
                {(
                  [
                    { key: 'notes', label: '笔记 · 精选' },
                    { key: 'skills', label: '收藏 · 技能' },
                  ] as const
                ).map((tab) => {
                  const active = activeTab === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setActiveTab(tab.key)}
                      className={`relative py-3 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        active ? 'text-[#17201B]' : 'text-[#738079] hover:text-[#17201B]'
                      }`}
                    >
                      {tab.label}
                      {active && (
                        <span className="absolute bottom-0 left-1/2 h-[2px] w-8 -translate-x-1/2 bg-[#C61A18]" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Tab Panels */}
              {activeTab === 'notes' && (
                <div className="grid grid-cols-2 gap-2.5 p-3">
                  {REDBOOK_NOTES.map((note, idx) => {
                    const isLiked = !!likedIds[note.id];
                    return (
                      <article
                        key={note.id}
                        onClick={() => setSelectedNote(note)}
                        className="group cursor-pointer overflow-hidden rounded-xl bg-[#FCFBF8] shadow-[0_2px_10px_rgba(23,32,27,0.04)] transition-transform duration-200 hover:-translate-y-0.5"
                      >
                        <RedbookCoverArt
                          variant={note.coverVariant}
                          className={idx % 3 === 0 ? 'aspect-[3/4]' : 'aspect-[4/4]'}
                        />
                        <div className="p-2.5">
                          <p className="line-clamp-2 text-[12px] font-medium leading-[1.45] text-[#17201B] group-hover:text-[#0E763B] transition-colors">
                            {note.title}
                          </p>
                          <div className="mt-2 flex items-center justify-between text-[10px] text-[#738079]">
                            <span>{note.tag}</span>
                            <button
                              type="button"
                              onClick={(e) => toggleLike(note.id, e)}
                              className={`inline-flex items-center gap-0.5 cursor-pointer ${
                                isLiked ? 'text-[#C61A18]' : ''
                              }`}
                              aria-label="点赞笔记"
                            >
                              <Heart
                                className="h-3 w-3"
                                fill={isLiked ? 'currentColor' : 'none'}
                              />
                              <span className="tabular-nums">
                                {note.likes + (isLiked ? 1 : 0)}
                              </span>
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}

              {activeTab === 'skills' && (
                <div className="space-y-4 p-4">
                  {DESIGNER_PROFILE.skillGroups.map((group) => (
                    <div
                      key={group.title}
                      className="rounded-xl bg-[#FCFBF8] p-4 shadow-[0_2px_8px_rgba(23,32,27,0.03)]"
                    >
                      <h4 className="text-xs font-medium text-[#0E763B]">
                        {group.title}
                      </h4>
                      <p className="mt-2 text-[12.5px] leading-relaxed text-[#3B4740]">
                        {group.items.join(' · ')}
                      </p>
                    </div>
                  ))}

                  <div className="rounded-xl bg-[#FCFBF8] p-4 shadow-[0_2px_8px_rgba(23,32,27,0.03)]">
                    <h4 className="text-xs font-medium text-[#0E763B]">实习与工作经历</h4>
                    <div className="mt-3 space-y-3">
                      {DESIGNER_PROFILE.internships.map((item) => (
                        <div
                          key={item.company}
                          className="border-b border-[#EAE5DA] pb-2.5 last:border-b-0 last:pb-0"
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-[12.5px] font-medium text-[#17201B]">
                              {item.company}
                            </span>
                            <span className="font-mono text-[10px] text-[#738079] tabular-nums whitespace-nowrap shrink-0">
                              {item.period}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[11px] text-[#0E763B]">
                            {item.role}
                          </p>
                          <p className="mt-1 text-[11.5px] leading-relaxed text-[#526058]">
                            {item.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

            {/* Subtle iPhone Home Indicator */}
            <div className="flex h-6 shrink-0 items-center justify-center bg-[#FCFBF8]">
              <div className="h-[4px] w-[124px] rounded-full bg-[#17201B]/28" />
            </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quiet external link & copy cue below phone frame */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[#526058]">
        <a
          href={DESIGNER_PROFILE.redbookUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 border-b border-[#17201B]/25 pb-0.5 text-[#17201B] transition-colors hover:border-[#C61A18] hover:text-[#C61A18]"
        >
          打开小红书主页
          <ExternalLink className="h-3 w-3" />
        </a>
        <span aria-hidden="true">·</span>
        <button
          type="button"
          onClick={() => onCopy(DESIGNER_PROFILE.redbookUrl, '小红书主页链接')}
          className="inline-flex items-center gap-1 hover:text-[#0E763B] transition-colors cursor-pointer"
        >
          复制主页链接
          <Copy className="h-3 w-3" />
        </button>
      </div>
    </section>
  );
};
