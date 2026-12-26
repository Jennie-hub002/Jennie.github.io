import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { HERO_ARTWORK_SRC, type ProjectItem, type RedbookNote } from '../data/portfolioData';

interface ProjectArtworkProps {
  variant: ProjectItem['artworkVariant'];
  className?: string;
  compact?: boolean;
}

const WOOD_EXHIBITION_IMAGES = [
  {
    src: './assets/aistudio/QYK_____-01-01-01_6eedacc2.jpg',
    alt: '钱云可木雕作品展《痕迹木语》主视觉海报',
  },
  {
    src: './assets/aistudio/____II-04_3d7c2f21.jpg',
    alt: '《痕迹木语》个展邀请函',
  },
  {
    src: './assets/aistudio/________1-07-07-07_29c6b227.jpg',
    alt: '《痕迹木语》个展展陈动线与作品目录',
  },
  {
    src: './assets/aistudio/_DSC9064_ace17317.jpg',
    alt: '《痕迹木语》个展展厅现场实拍',
  },
  {
    src: './assets/aistudio/____-06_be529f4b.jpg',
    alt: '当代木雕艺术群展主视觉海报',
  },
  {
    src: './assets/aistudio/____II-02_af9022c9.jpg',
    alt: '当代木雕艺术群展邀请函',
  },
  {
    src: './assets/aistudio/____-08-08-08-08_2eeebe18.jpg',
    alt: '当代木雕艺术群展展陈动线与作品目录',
  },
  {
    src: './assets/aistudio/_DSC9089_71a629c5.jpg',
    alt: '当代木雕艺术群展展厅入口实拍',
  },
] as const;

const PACKAGING_IMAGES = [
  {
    src: './assets/aistudio/1d6b29494d82a5f2221469d0d6cb1335_d55ac2bf.jpg',
    alt: '衢州人请你嗦粉干礼盒手持场景实拍',
  },
  {
    src: './assets/aistudio/1_2_1eab7a43.jpg',
    alt: '衢州人请你嗦粉干礼盒桌面陈列实拍',
  },
  {
    src: './assets/aistudio/2ad48ae506bf713f18fc79a2556d065f_0f7b015a.jpg',
    alt: '衢州人请你嗦粉干礼盒与辣酱组合实拍',
  },
  {
    src: './assets/aistudio/4_4840d837.png',
    alt: '龙游人请你食笋干礼盒窗景实拍',
  },
  {
    src: './assets/aistudio/2_cc1aef72.png',
    alt: '龙游人请你食笋干礼盒俯拍陈列',
  },
] as const;

const LIGHTSTAR_IMAGES: readonly GalleryImageItem[] = [
  {
    src: './assets/aistudio/1_04fdb476.jpg',
    alt: 'Lightstar 夯土灯具棚拍全景与星点透光效果',
  },
  {
    src: './assets/aistudio/2_ea075481.jpg',
    alt: 'Lightstar 夯土灯具客厅石材茶几陈设实拍',
  },
  {
    src: './assets/aistudio/3_1272889a.jpg',
    alt: 'Lightstar 夯土灯具木质书桌工作室场景实拍',
  },
  {
    src: './assets/aistudio/4_8c21b7d1.jpg',
    alt: 'Lightstar 夯土灯具石台展陈空间实拍',
  },
];

type GalleryCrop = {
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
  readonly naturalWidth: number;
  readonly naturalHeight: number;
  readonly bg?: string;
};

type GalleryImageItem = {
  readonly src: string;
  readonly alt: string;
  readonly crop?: GalleryCrop;
};

const ONECITY_IMAGES: readonly GalleryImageItem[] = [
  {
    src: './assets/aistudio/Rander_04032e4d.jpg',
    alt: '建筑夜景效果渲染图',
  },
  {
    src: './assets/aistudio/_____fde1818e.jpg',
    alt: '体块生成演变分析图',
  },
  {
    src: './assets/aistudio/___509372e2.jpg',
    alt: '建筑剖透视图',
  },
  {
    src: './assets/aistudio/____-Explored_091e9db6.png',
    alt: '轴测拆解爆炸图',
  },
  {
    src: './assets/aistudio/______9ccd9240.jpg',
    alt: '艺术家背景与材料肌理拼贴板',
  },
  {
    src: './assets/aistudio/01-________b9cfcd1e.jpg',
    alt: '人体比例模度分析图',
  },
  {
    src: './assets/aistudio/02-________2b5bffac.jpg',
    alt: '家具尺度与人体姿态序列图',
  },
  {
    src: './assets/aistudio/______8873aa58.jpg',
    alt: '基地周边院落类型与大场地分析图',
  },
  {
    src: './assets/aistudio/01-1_100____-2_7284c237.jpg',
    alt: '1:100场地实体模型俯拍图',
  },
  {
    src: './assets/aistudio/02-1_20__-7_696aa181.jpg',
    alt: '1:20墙身模型立面实拍图',
  },
  {
    src: './assets/aistudio/02-1_20__-1_2ff00b82.png',
    alt: '1:20墙身模型剖面实拍图',
    // Non-destructive 4:3 crop matching 02-1比20墙身-7 (91.1% width, 19.0% bottom baseline).
    crop: {
      x: 2584,
      y: 1178,
      w: 5500,
      h: 4125,
      naturalWidth: 9480,
      naturalHeight: 5334,
      bg: '#000000',
    },
  },
];

const GOA_IMAGES: readonly GalleryImageItem[] = [
  {
    src: './assets/aistudio/Step1_e267cacc.png',
    alt: 'Step 1 历史的遗存：吴江古城墙与1949年盛家厍地图考据',
  },
  {
    src: './assets/aistudio/Step2_d9e61b27.png',
    alt: 'Step 2 当下生活风貌：历史建筑、古树、古桥与原住民保留',
  },
  {
    src: './assets/aistudio/Step3_b16226bc.png',
    alt: 'Step 3 引入交通，接入城市：人车混行、分时管控与接驳节点',
  },
  {
    src: './assets/aistudio/Step4_beedcaa8.png',
    alt: 'Step 4 地下系统：地下车库与箱涵连接分析',
  },
  {
    src: './assets/aistudio/Step5_6aecad24.png',
    alt: 'Step 5 场地分区：枕水人家、邻水餐饮与滨水商业片区',
  },
  {
    src: './assets/aistudio/Step6_9e8f1805.png',
    alt: 'Step 6 场地肌理重塑：接续肌理与历史肌理对照',
  },
  {
    src: './assets/aistudio/Step7_f5af2588.png',
    alt: 'Step 7 多种业态功能复合：11处店铺一二层平面与业态分工',
  },
  {
    src: './assets/aistudio/Step7_1_21076eab.png',
    alt: 'Step 7 多种业态功能复合：主力餐饮店铺平面与尺度标注',
  },
  {
    src: './assets/aistudio/Step8_664fe7cd.png',
    alt: 'Step 8 风貌协调：修复驳岸历史照片与改造效果对比',
  },
  {
    src: './assets/aistudio/Step8_1_b7737190.png',
    alt: 'Step 8 风貌协调：历史肌理剖面（支摘窗与吧台）',
  },
  {
    src: './assets/aistudio/Step8_2_23e18d46.png',
    alt: 'Step 8 风貌协调：历史肌理剖面（支摘窗与美人靠）',
  },
  {
    src: './assets/aistudio/Step8_3_c3f784c3.png',
    alt: 'Step 8 风貌协调：落地玻璃滨水立面剖面与效果',
  },
  {
    src: './assets/aistudio/Step8_4_064f88c1.png',
    alt: 'Step 8 风貌协调：老街杂货铺（宝珍烟杂店）保留与修复',
  },
  {
    src: './assets/aistudio/Step8_5_1e39a818.png',
    alt: 'Step 8 风貌协调：街道客厅改造前后对比与空间效果',
  },
  {
    src: './assets/aistudio/Step9_560a2a1d.png',
    alt: '枕水人家片区#4与#2号墙身大样及4号商铺立面',
  },
];

const GalleryPlate: React.FC<{
  item: GalleryImageItem;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  title?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync' | 'auto';
  onLoad?: () => void;
  onClick?: (e: React.MouseEvent<Element>) => void;
}> = ({ item, alt, className = '', style, title, loading, decoding, onLoad, onClick }) => {
  if (item.crop) {
    const { x, y, w, h, naturalWidth, naturalHeight, bg = '#000000' } = item.crop;
    return (
      <svg
        viewBox={`${x} ${y} ${w} ${h}`}
        width={w}
        height={h}
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
        onClick={onClick}
        style={{ ...style, backgroundColor: bg }}
        className={className}
      >
        {title ? <title>{title}</title> : null}
        <rect x={x} y={y} width={w} height={h} fill={bg} />
        <image
          href={item.src}
          x={0}
          y={0}
          width={naturalWidth}
          height={naturalHeight}
          onLoad={onLoad}
        />
      </svg>
    );
  }

  return (
    <img
      src={item.src}
      alt={alt}
      draggable={false}
      referrerPolicy="no-referrer"
      loading={loading}
      decoding={decoding}
      title={title}
      onLoad={onLoad}
      onClick={onClick}
      style={style}
      className={className}
    />
  );
};

const GalleryLightbox: React.FC<{
  items: readonly GalleryImageItem[];
  activeIndex: number;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}> = ({ items, activeIndex, onChangeIndex, onClose }) => {
  const total = items.length;
  const current = items[activeIndex];
  const stageRef = useRef<HTMLDivElement>(null);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const isSwipingRef = useRef(false);
  const wrapTimerRef = useRef<number | null>(null);
  const hideArrowsTimerRef = useRef<number | null>(null);

  // Track position inside [lastClone, ...images, firstClone]; real slides live at 1..total.
  const [trackPos, setTrackPos] = useState(activeIndex + 1);
  const [animateTrack, setAnimateTrack] = useState(true);
  const [dragOffsetX, setDragOffsetX] = useState(0);
  const [hoveredSide, setHoveredSide] = useState<'left' | 'right' | null>(null);
  const [swipeRevealed, setSwipeRevealed] = useState(false);

  const extendedSlides = [items[total - 1], ...items, items[0]];

  const clearWrapTimer = useCallback(() => {
    if (wrapTimerRef.current !== null) {
      window.clearTimeout(wrapTimerRef.current);
      wrapTimerRef.current = null;
    }
  }, []);

  const flashControls = useCallback(() => {
    setSwipeRevealed(true);
    if (hideArrowsTimerRef.current !== null) {
      window.clearTimeout(hideArrowsTimerRef.current);
    }
    hideArrowsTimerRef.current = window.setTimeout(() => {
      setSwipeRevealed(false);
      hideArrowsTimerRef.current = null;
    }, 1100);
  }, []);

  useEffect(() => {
    return () => {
      clearWrapTimer();
      if (hideArrowsTimerRef.current !== null) {
        window.clearTimeout(hideArrowsTimerRef.current);
      }
    };
  }, [clearWrapTimer]);

  const moveStep = useCallback(
    (delta: 1 | -1, reveal = false) => {
      clearWrapTimer();
      if (reveal) flashControls();

      setAnimateTrack(true);
      setTrackPos((prevPos) => {
        let base = prevPos;
        if (base <= 0) base = total;
        else if (base >= total + 1) base = 1;

        const nextPos = base + delta;
        const nextRealIndex = (nextPos - 1 + total) % total;
        onChangeIndex(nextRealIndex);

        if (nextPos === 0 || nextPos === total + 1) {
          wrapTimerRef.current = window.setTimeout(() => {
            setAnimateTrack(false);
            setTrackPos(nextPos === 0 ? total : 1);
            wrapTimerRef.current = null;
          }, 560);
        }

        return nextPos;
      });
    },
    [clearWrapTimer, flashControls, onChangeIndex, total]
  );

  const jumpToIndex = useCallback(
    (idx: number) => {
      clearWrapTimer();
      setAnimateTrack(true);
      setTrackPos(idx + 1);
      onChangeIndex(idx);
    },
    [clearWrapTimer, onChangeIndex]
  );

  const showPrev = useCallback(() => moveStep(-1), [moveStep]);
  const showNext = useCallback(() => moveStep(1), [moveStep]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        e.stopImmediatePropagation();
        moveStep(-1, true);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        e.stopImmediatePropagation();
        moveStep(1, true);
      }
    };

    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown, true);
    };
  }, [moveStep, onClose]);

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    if (ratio <= 0.22) {
      setHoveredSide('left');
    } else if (ratio >= 0.78) {
      setHoveredSide('right');
    } else {
      setHoveredSide(null);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    clearWrapTimer();
    swipeStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    isSwipingRef.current = false;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = swipeStartRef.current;
    if (!start || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - start.x;
    const dy = e.touches[0].clientY - start.y;

    if (!isSwipingRef.current) {
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
        isSwipingRef.current = true;
        setAnimateTrack(false);
        flashControls();
      } else {
        return;
      }
    }

    setDragOffsetX(dx);
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = swipeStartRef.current;
    const wasSwiping = isSwipingRef.current;
    swipeStartRef.current = null;
    isSwipingRef.current = false;
    setDragOffsetX(0);

    if (!start || !wasSwiping || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - start.x;
    if (Math.abs(dx) > 48) {
      moveStep(dx < 0 ? 1 : -1, true);
    } else {
      setAnimateTrack(true);
    }
  };

  const showLeft = swipeRevealed || hoveredSide === 'left';
  const showRight = swipeRevealed || hoveredSide === 'right';

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`图集大图预览：${current.alt}`}
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#081A10]/94 text-[#F7F4ED] backdrop-blur-[6px] select-none"
    >
      {/* Top Bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8 shrink-0"
      >
        <div className="flex min-w-0 items-center gap-3 text-xs sm:text-sm">
          <span className="font-mono tracking-[0.12em] text-[#F7A6C8] tabular-nums shrink-0">
            {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <span className="text-[#F7F4ED]/30 shrink-0" aria-hidden="true">
            ·
          </span>
          <span className="truncate text-[#F7F4ED]/90">{current.alt}</span>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          aria-label="关闭大图预览"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F7F4ED]/20 bg-[#F7F4ED]/8 text-[#F7F4ED] transition-colors hover:bg-[#F7F4ED]/18 cursor-pointer"
        >
          <X className="h-4.5 w-4.5" />
        </button>
      </div>

      {/* Main Image Stage */}
      <div
        ref={stageRef}
        onMouseMove={handleStageMouseMove}
        onMouseLeave={() => setHoveredSide(null)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        className="relative flex min-h-0 flex-1 items-center overflow-hidden touch-pan-y"
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            showPrev();
          }}
          onMouseEnter={() => setHoveredSide('left')}
          onFocus={() => setHoveredSide('left')}
          onBlur={() => setHoveredSide(null)}
          aria-label="上一张展览图片"
          className={`absolute left-2 top-1/2 z-20 flex h-16 w-12 -translate-y-1/2 items-center justify-center text-[#F7F4ED]/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-110 hover:text-white focus-visible:opacity-100 sm:left-5 sm:h-20 sm:w-14 cursor-pointer ${
            showLeft ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-1.5'
          }`}
        >
          <ChevronLeft className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={1.6} />
        </button>

        {/* Silky Infinite Horizontal Track */}
        <div
          style={{
            transform: `translate3d(calc(-${trackPos * 100}% + ${dragOffsetX}px), 0, 0)`,
            transition: animateTrack
              ? 'transform 540ms cubic-bezier(0.22, 1, 0.36, 1)'
              : 'none',
          }}
          className="flex h-full w-full will-change-transform"
        >
          {extendedSlides.map((slide, idx) => {
            const isCurrent = idx === trackPos;
            return (
              <div
                key={`${idx}-${slide.src}`}
                className="flex h-full w-full shrink-0 items-center justify-center px-6 sm:px-20"
              >
                <GalleryPlate
                  item={slide}
                  alt={isCurrent ? slide.alt : ''}
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    transition: animateTrack
                      ? 'transform 540ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease'
                      : 'none',
                  }}
                  className={`max-h-[72dvh] max-w-[88vw] ${
                    slide.crop ? 'h-auto w-auto bg-black' : 'bg-[#FCFBF8] object-contain'
                  } shadow-[0_24px_80px_rgba(0,0,0,0.45)] sm:max-h-[76dvh] sm:max-w-[80vw] ${
                    isCurrent ? 'scale-100 opacity-100' : 'scale-[0.95] opacity-45'
                  }`}
                />
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            showNext();
          }}
          onMouseEnter={() => setHoveredSide('right')}
          onFocus={() => setHoveredSide('right')}
          onBlur={() => setHoveredSide(null)}
          aria-label="下一张展览图片"
          className={`absolute right-2 top-1/2 z-20 flex h-16 w-12 -translate-y-1/2 items-center justify-center text-[#F7F4ED]/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-110 hover:text-white focus-visible:opacity-100 sm:right-5 sm:h-20 sm:w-14 cursor-pointer ${
            showRight ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-1.5'
          }`}
        >
          <ChevronRight className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={1.6} />
        </button>
      </div>

      {/* Bottom Thumbnail Strip */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex shrink-0 items-center justify-center gap-2 overflow-x-auto no-scrollbar px-5 py-4 sm:gap-2.5 sm:py-5"
      >
        {items.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.src}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                jumpToIndex(idx);
              }}
              aria-label={`切换到第 ${idx + 1} 张：${item.alt}`}
              aria-current={isActive ? 'true' : undefined}
              className={`h-11 shrink-0 overflow-hidden bg-[#FCFBF8] transition-all duration-200 cursor-pointer sm:h-13 ${
                isActive
                  ? 'opacity-100 ring-2 ring-[#F7A6C8] ring-offset-2 ring-offset-[#081A10] scale-105'
                  : 'opacity-45 hover:opacity-85'
              }`}
            >
              <GalleryPlate
                item={item}
                alt=""
                className="h-full w-auto object-contain"
              />
            </button>
          );
        })}
      </div>
    </div>,
    document.body
  );
};

const SlidingGallery: React.FC<{
  items: readonly GalleryImageItem[];
  ariaLabel: string;
  className?: string;
  compact?: boolean;
}> = ({ items, ariaLabel, className = '', compact = false }) => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number; startOffset: number } | null>(null);
  const isHorizontalSwipeRef = useRef(false);
  const suppressClickRef = useRef(false);

  const [offset, setOffset] = useState(0);
  const [maxOffset, setMaxOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const updateBounds = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    const nextMax = Math.max(0, track.scrollWidth - viewport.clientWidth);
    setMaxOffset(nextMax);
    setOffset((prev) => Math.min(prev, nextMax));
  }, []);

  useEffect(() => {
    updateBounds();
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track || typeof ResizeObserver === 'undefined') return;

    const ro = new ResizeObserver(updateBounds);
    ro.observe(viewport);
    ro.observe(track);
    return () => ro.disconnect();
  }, [updateBounds]);

  const slideBy = useCallback(
    (direction: 'next' | 'prev') => {
      const viewport = viewportRef.current;
      if (!viewport) return;
      const step = Math.max(120, Math.round(viewport.clientWidth * 0.62));
      setOffset((prev) => {
        if (maxOffset <= 0) return 0;
        if (direction === 'next') {
          if (prev >= maxOffset - 2) return 0;
          return Math.min(maxOffset, prev + step);
        }
        return Math.max(0, prev - step);
      });
    },
    [maxOffset]
  );

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY, startOffset: offset };
    isHorizontalSwipeRef.current = false;
    suppressClickRef.current = false;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    if (!start || e.touches.length !== 1) return;
    const t = e.touches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;

    if (!isHorizontalSwipeRef.current) {
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
        isHorizontalSwipeRef.current = true;
        suppressClickRef.current = true;
        setIsDragging(true);
      } else {
        return;
      }
    }

    const next = Math.max(0, Math.min(maxOffset, start.startOffset - dx));
    setOffset(next);
  };

  const handleTouchEnd = () => {
    touchStartRef.current = null;
    isHorizontalSwipeRef.current = false;
    setIsDragging(false);
    if (suppressClickRef.current) {
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 220);
    }
  };

  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (suppressClickRef.current) {
      e.stopPropagation();
      return;
    }
    if (!compact && maxOffset > 2 && viewportRef.current) {
      const rect = viewportRef.current.getBoundingClientRect();
      const relativeX = (e.clientX - rect.left) / rect.width;
      if (relativeX >= 0.68) {
        e.stopPropagation();
        slideBy('next');
      }
    }
  };

  const handleAdvanceClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    slideBy('next');
  };

  const handlePrevClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    slideBy('prev');
  };

  const handleImageClick = (e: React.MouseEvent<Element>, idx: number) => {
    if (compact) return;
    e.stopPropagation();
    if (suppressClickRef.current) return;
    setLightboxIndex(idx);
  };

  return (
    <>
      <div
        ref={viewportRef}
        onClick={handleContainerClick}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        className={`group/gallery relative overflow-hidden bg-[#F2EDE2] select-none touch-pan-y ${className}`}
        aria-label={ariaLabel}
      >
        <div
          ref={trackRef}
          style={{ transform: `translate3d(-${offset}px, 0, 0)` }}
          className={`flex h-full w-max items-center ${
            compact ? 'gap-1.5 px-2.5 py-2.5' : 'gap-1.5 px-4 py-4 sm:gap-2 sm:px-5 sm:py-5'
          } ${isDragging ? '' : 'transition-transform duration-500 ease-gallery'}`}
        >
          {items.map((item, idx) => (
            <GalleryPlate
              key={item.src}
              item={item}
              alt={item.alt}
              onLoad={updateBounds}
              onClick={(e) => handleImageClick(e, idx)}
              loading="eager"
              decoding="async"
              title={compact ? undefined : '点击查看大图'}
              className={`relative z-0 h-full w-auto max-w-none shrink-0 ${
                item.crop ? 'bg-black' : 'bg-[#FCFBF8] object-contain'
              } shadow-[0_4px_12px_rgba(23,32,27,0.08)] transition-[transform,box-shadow] duration-300 ease-gallery ${
                compact
                  ? 'hover:z-20 hover:scale-[1.06]'
                  : 'cursor-zoom-in hover:z-20 hover:scale-[1.08] hover:shadow-[0_14px_30px_rgba(23,32,27,0.18)]'
              }`}
            />
          ))}
        </div>

        {/* Subtle edge gradients so entering/exiting plates soften naturally */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-4 bg-gradient-to-r from-[#F2EDE2] to-transparent sm:w-6"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-4 bg-gradient-to-l from-[#F2EDE2] to-transparent sm:w-6"
        />

        {!compact && maxOffset > 2 && offset > 2 && (
          <button
            type="button"
            onClick={handlePrevClick}
            aria-label="向右滑动查看上一组展览图片"
            className="absolute left-2.5 top-1/2 z-30 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#FCFBF8]/92 text-[#17201B] shadow-[0_4px_14px_rgba(23,32,27,0.14)] backdrop-blur-[2px] transition-all duration-200 hover:scale-105 hover:bg-[#FCFBF8] hover:text-[#0E763B] sm:left-3.5 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        )}

        {!compact && maxOffset > 2 && (
          <button
            type="button"
            onClick={handleAdvanceClick}
            aria-label="点击右侧向左滑动查看更多展览图片"
            className="absolute right-2.5 top-1/2 z-30 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#FCFBF8]/92 text-[#17201B] shadow-[0_4px_14px_rgba(23,32,27,0.14)] backdrop-blur-[2px] transition-all duration-200 hover:scale-105 hover:bg-[#FCFBF8] hover:text-[#0E763B] sm:right-3.5 cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>

      {!compact && lightboxIndex !== null && (
        <GalleryLightbox
          items={items}
          activeIndex={lightboxIndex}
          onChangeIndex={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  );
};

/**
 * Bespoke museum-grade editorial SVG plates matching the risograph grain,
 * emerald green, gallery cream, blossom pink, and crimson palette of the hero artwork.
 */
export const ProjectArtwork: React.FC<ProjectArtworkProps> = ({
  variant,
  className = '',
  compact = false,
}) => {
  switch (variant) {
    case 'suv':
      return (
        <div
          className={`relative overflow-hidden bg-[#F4F1EA] ${className}`}
          aria-label="广汽丰田xCAA·SUV设计竞赛提案实景效果图"
        >
          <img
            src="./assets/aistudio/2495863a6ba8ca6f604a0a4df0ea399e_2cf73af3.jpeg"
            alt="广汽丰田xCAA·SUV设计竞赛提案侧面效果图"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-[50%_68%]"
          />
        </div>
      );

    case 'wood':
      return (
        <SlidingGallery
          items={WOOD_EXHIBITION_IMAGES}
          ariaLabel="《痕迹木语》系列群展与个展图集"
          className={className}
          compact={compact}
        />
      );

    case 'packaging':
      return (
        <SlidingGallery
          items={PACKAGING_IMAGES}
          ariaLabel="城市风物系列礼盒设计实拍图集"
          className={className}
          compact={compact}
        />
      );

    case 'lightstar':
      return (
        <SlidingGallery
          items={LIGHTSTAR_IMAGES}
          ariaLabel="Lightstar 夯土灯具实物摄影图集"
          className={className}
          compact={compact}
        />
      );

    case 'magazine':
      return (
        <div
          className={`relative overflow-hidden bg-[#ECE7DB] ${className}`}
          aria-label="之江创意园“艺创小镇”公众号与“艺创于此”专栏视觉图板"
        >
          <svg
            viewBox="0 0 800 540"
            className="h-full w-full"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="艺创小镇公众号与艺创于此专栏截图展示"
          >
            <defs>
              <clipPath id="magazine-town-clip">
                <rect x="74" y="96" width="326" height="316" />
              </clipPath>
              <clipPath id="magazine-column-clip">
                <rect x="400" y="62" width="326" height="416" />
              </clipPath>
            </defs>

            <rect width="800" height="540" fill="#ECE7DB" />

            {/* Left rect: 艺创小镇公众号账号信息 (ratio-locked crop y=270..1413) */}
            <rect x="74" y="62" width="326" height="416" fill="#FFFFFF" />
            <rect x="74" y="408" width="326" height="70" fill="#F8F8F8" />
            <image
              href="./assets/aistudio/4210527677ec61a04043128a51f9f165_a271f7a8.png"
              x="74"
              y="21.37"
              width="326"
              height="706.75"
              preserveAspectRatio="xMidYMin slice"
              clipPath="url(#magazine-town-clip)"
            />

            {/* Right rect: 艺创于此系列专栏信息 (exact ratio crop y=260..1764) */}
            <rect x="400" y="62" width="326" height="416" fill="#FFFFFF" />
            <rect x="400" y="62" width="326" height="12" fill="#043496" />
            <image
              href="./assets/aistudio/4ae3e5e8f4ac3da077f7398c510a1ac5_40908ece.png"
              x="400"
              y="-9.89"
              width="326"
              height="706.75"
              preserveAspectRatio="xMidYMin slice"
              clipPath="url(#magazine-column-clip)"
            />

            {/* Crisp editorial spread fold & hairline frame */}
            <line x1="400" y1="62" x2="400" y2="478" stroke="#17201B" strokeOpacity="0.14" />
            <rect
              x="74"
              y="62"
              width="652"
              height="416"
              fill="none"
              stroke="#17201B"
              strokeOpacity="0.08"
            />
          </svg>
        </div>
      );

    case 'onecity':
      return (
        <SlidingGallery
          items={ONECITY_IMAGES}
          ariaLabel="零壹城市建筑事务所国际项目视觉图集"
          className={className}
          compact={compact}
        />
      );

    case 'goa':
      return (
        <SlidingGallery
          items={GOA_IMAGES}
          ariaLabel="苏州吴江古城改造项目图集"
          className={className}
          compact={compact}
        />
      );
  }
};

export const RedbookCoverArt: React.FC<{ variant: RedbookNote['coverVariant']; className?: string }> = ({
  variant,
  className = '',
}) => {
  if (variant === 'portrait') {
    return (
      <div className={`relative overflow-hidden bg-[#0E763B] ${className}`}>
        <img
          src={HERO_ARTWORK_SRC}
          alt="江书妍主视觉插画"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-top"
        />
      </div>
    );
  }

  if (variant === 'suv') return <ProjectArtwork variant="suv" className={className} />;
  if (variant === 'wood') return <ProjectArtwork variant="wood" className={className} compact />;
  if (variant === 'packaging') return <ProjectArtwork variant="packaging" className={className} compact />;
  if (variant === 'lightstar') return <ProjectArtwork variant="lightstar" className={className} compact />;
  if (variant === 'zhijiang') return <ProjectArtwork variant="magazine" className={className} />;
  if (variant === 'onecity') return <ProjectArtwork variant="onecity" className={className} compact />;

  if (variant === 'caa') {
    return (
      <div className={`relative flex flex-col justify-between overflow-hidden bg-[#0E763B] p-4 text-[#F7F4ED] ${className}`}>
        <span className="font-mono text-[10px] tracking-widest opacity-75">CAA · 2020–2028</span>
        <div className="my-3 font-serif text-2xl leading-tight">
          中国美术学院
          <br />
          <span className="text-[#F7A6C8]">本硕连读</span>
        </div>
        <span className="text-[11px] opacity-80">一、二等学业奖学金 · 未来杯二等奖</span>
      </div>
    );
  }

  return (
    <div className={`relative flex flex-col justify-between overflow-hidden bg-[#F7A6C8] p-4 text-[#17201B] ${className}`}>
      <span className="font-mono text-[10px] tracking-widest text-[#0B6634]">LEADERSHIP</span>
      <div className="my-3 font-serif text-3xl font-semibold text-[#0B6634] tabular-nums">40+</div>
      <span className="text-[11px] leading-snug text-[#17201B]/85">场校级活动筹办 · 18,000+ 参与人次</span>
    </div>
  );
};
