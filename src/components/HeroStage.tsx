import React, { useEffect, useRef, useState, useCallback } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  DESIGNER_PROFILE,
  HERO_ARTWORK_SRC,
  PROJECTS,
  type ProjectItem,
  type SectionKey,
} from '../data/portfolioData';

interface HeroStageProps {
  onNavigateSection: (section: Exclude<SectionKey, 'hero'>) => void;
  onSelectProject: (project: ProjectItem) => void;
  onCopy: (text: string, label: string) => void;
}

/** Cycling 4-project wave windows on desktop; 3-project wave windows on mobile. */
const DESKTOP_BATCHES: number[][] = [
  [0, 1, 2, 3],
  [4, 5, 6, 0],
];

const MOBILE_BATCHES: number[][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 0, 1],
];

interface FlowerState {
  slotIndex: number; // 0..3 inside the active wave
  projectIndex: number; // 0..PROJECTS.length-1
  x: number;
  y: number;
  baseSpeedX: number;
  baseSpeedY: number;
  speedFactor: number;
  angle: number;
  spinSpeed: number;
  phase: number;
  freq1: number;
  freq2: number;
  amp1: number;
  amp2: number;
  size: number;
  scale: number;
  opacity: number;
  age: number;
  maxAge: number;
  bloomDelay: number;
  spawnOffsetX: number;
  spawnOffsetY: number;
  caught: boolean;
  completed: boolean;
  hoverInfluence: number; // 0..1 continuous smoothstep proximity field
  magX: number; // subtle buoyant lean toward cursor
  magY: number;
  scaleVel: number; // critically damped spring velocity for silky scale
  rotFactor: number; // smoothed spin damping factor
  floatPhase: number; // gentle breathing phase while suspended
}

interface SpriteLabelState {
  projectIndex: number;
  x: number;
  y: number;
  visible: boolean;
}

/**
 * Samples a clean pure-background risograph patch from the top-left corner of
 * the uploaded portrait and mirrors it into a seamless 2×2 tileable canvas URL
 * so the full viewport shares the exact screen-print grain & emerald hue.
 */
function buildSeamlessRisoBackground(img: HTMLImageElement): {
  tileUrl: string;
  baseHex: string;
  tileSizePx: string;
} | null {
  try {
    const nw = img.naturalWidth;
    const nh = img.naturalHeight;
    if (nw < 80 || nh < 80) return null;

    // Sample spotless pure emerald risograph patch from top-right corner (zero hair/face pixels)
    const sx = Math.floor(nw * 0.76);
    const sy = Math.floor(nh * 0.04);
    const sampleSize = Math.floor(Math.min(nw * 0.2, nh * 0.2));
    const tileDim = Math.min(256, sampleSize);

    const sampleCanvas = document.createElement('canvas');
    sampleCanvas.width = tileDim;
    sampleCanvas.height = tileDim;
    const sCtx = sampleCanvas.getContext('2d');
    if (!sCtx) return null;
    sCtx.drawImage(img, sx, sy, sampleSize, sampleSize, 0, 0, tileDim, tileDim);

    const imgData = sCtx.getImageData(0, 0, tileDim, tileDim);
    const pixels = imgData.data;
    let rSum = 0;
    let gSum = 0;
    let bSum = 0;
    const count = pixels.length / 4;
    for (let i = 0; i < pixels.length; i += 4) {
      rSum += pixels[i];
      gSum += pixels[i + 1];
      bSum += pixels[i + 2];
    }
    const r = Math.round(rSum / count);
    const g = Math.round(gSum / count);
    const b = Math.round(bSum / count);
    const baseHex = `#${r.toString(16).padStart(2, '0')}${g
      .toString(16)
      .padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;

    // Soften any bright/dark outlier pixels near the mirror boundary (preventing diamond motifs)
    const borderMargin = 14;
    for (let y = 0; y < tileDim; y++) {
      for (let x = 0; x < tileDim; x++) {
        const nearEdge =
          x < borderMargin ||
          x >= tileDim - borderMargin ||
          y < borderMargin ||
          y >= tileDim - borderMargin;
        if (!nearEdge) continue;
        const idx = (y * tileDim + x) * 4;
        const distEdge = Math.min(x, tileDim - 1 - x, y, tileDim - 1 - y);
        const blend = Math.min(1, distEdge / borderMargin);
        pixels[idx] = Math.round(r * (1 - blend) + pixels[idx] * blend);
        pixels[idx + 1] = Math.round(g * (1 - blend) + pixels[idx + 1] * blend);
        pixels[idx + 2] = Math.round(b * (1 - blend) + pixels[idx + 2] * blend);
      }
    }
    sCtx.putImageData(imgData, 0, 0);

    // Build seamless 2×2 mirrored tile with zero hard seams
    const out = document.createElement('canvas');
    out.width = tileDim * 2;
    out.height = tileDim * 2;
    const ctx = out.getContext('2d');
    if (!ctx) return null;

    ctx.drawImage(sampleCanvas, 0, 0);
    ctx.save();
    ctx.translate(tileDim * 2, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(sampleCanvas, 0, 0);
    ctx.restore();
    ctx.save();
    ctx.translate(0, tileDim * 2);
    ctx.scale(1, -1);
    ctx.drawImage(sampleCanvas, 0, 0);
    ctx.restore();
    ctx.save();
    ctx.translate(tileDim * 2, tileDim * 2);
    ctx.scale(-1, -1);
    ctx.drawImage(sampleCanvas, 0, 0);
    ctx.restore();

    // Scale tile display size so background speckles match the rendered portrait's grain size
    const renderedWidth = img.getBoundingClientRect().width || 720;
    const renderedPatchSize = sampleSize * (renderedWidth / nw);
    const doublePatch = Math.max(180, Math.round(renderedPatchSize * 2));

    return {
      tileUrl: out.toDataURL('image/png'),
      baseHex,
      tileSizePx: `${doublePatch}px ${doublePatch}px`,
    };
  } catch {
    return null;
  }
}

/**
 * Generates an offscreen canvas containing a wax-crayon / risograph flower
 * framed by a crisp gallery-cream hand-cut paper edge (#FAF8F3).
 */
function createCrayonFlowerSprite(
  color: string,
  accent: string,
  petalCount: number,
  seed: number
): HTMLCanvasElement {
  const size = 152;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const cx = size / 2;
  const cy = size / 2;

  let s = seed * 9301 + 49297;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };

  const petals = Array.from({ length: petalCount }, (_, i) => ({
    angle: (i * Math.PI * 2) / petalCount + (rand() - 0.5) * 0.2,
    len: 28 + rand() * 8,
    wid: 16 + rand() * 4.5,
    ox: (rand() - 0.5) * 2.2,
    oy: (rand() - 0.5) * 2.2,
    tilt: (rand() - 0.5) * 0.14,
  }));

  // Crisp gallery-cream hand-cut paper edge silhouette
  const cutoutPad = 7.5;
  ctx.save();
  ctx.fillStyle = '#FAF8F3';
  ctx.beginPath();
  ctx.arc(cx, cy, 17, 0, Math.PI * 2);
  ctx.fill();

  for (const p of petals) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(p.angle);
    ctx.beginPath();
    ctx.ellipse(
      p.len * 0.58 + p.ox,
      p.oy,
      p.len * 0.52 + cutoutPad,
      p.wid * 0.86 + cutoutPad,
      p.tilt,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  // Overlapping dry-brush wax-crayon petals
  for (const p of petals) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(p.angle);

    for (let pass = 0; pass < 3; pass++) {
      ctx.beginPath();
      const jx = (rand() - 0.5) * 2.1;
      const jy = (rand() - 0.5) * 2.1;
      ctx.ellipse(
        p.len * 0.58 + p.ox + jx,
        p.oy + jy,
        p.len * 0.51,
        p.wid * (pass === 2 ? 0.56 : 0.84),
        p.tilt,
        0,
        Math.PI * 2
      );
      ctx.fillStyle = pass === 2 ? accent : color;
      ctx.globalAlpha = pass === 0 ? 0.94 : pass === 1 ? 0.65 : 0.52;
      ctx.fill();
    }

    ctx.beginPath();
    ctx.ellipse(
      p.len * 0.58 + p.ox,
      p.oy,
      p.len * 0.52,
      p.wid * 0.84,
      p.tilt,
      0,
      Math.PI * 2
    );
    ctx.strokeStyle = color === '#FBF8F1' || color === '#EDE7DB' ? '#17201B' : color;
    ctx.globalAlpha = color === '#FBF8F1' || color === '#EDE7DB' ? 0.24 : 0.38;
    ctx.lineWidth = 1.4;
    ctx.setLineDash([4, 3]);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.restore();
  }

  // Risograph wax-grain speckles
  for (let d = 0; d < 135; d++) {
    const ang = rand() * Math.PI * 2;
    const rad = 8 + rand() * 38;
    const px = cx + Math.cos(ang) * rad;
    const py = cy + Math.sin(ang) * rad;
    ctx.fillStyle = d % 3 === 0 ? '#FFFFFF' : d % 5 === 0 ? '#0B5A2E' : accent;
    ctx.globalAlpha = 0.28 + rand() * 0.38;
    ctx.fillRect(px, py, 1.4 + rand() * 1.4, 1.4 + rand() * 1.4);
  }

  // Textured flower stamen center
  ctx.beginPath();
  ctx.arc(cx, cy, 9.2, 0, Math.PI * 2);
  ctx.fillStyle = accent === '#C61A18' ? '#C61A18' : '#0B6634';
  ctx.globalAlpha = 0.96;
  ctx.fill();

  for (let k = 0; k < 10; k++) {
    const ka = (k * Math.PI * 2) / 10 + rand() * 0.35;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(ka) * 11.4, cy + Math.sin(ka) * 11.4, 1.6, 0, Math.PI * 2);
    ctx.fillStyle = '#FAF8F3';
    ctx.globalAlpha = 0.92;
    ctx.fill();
  }

  ctx.globalAlpha = 1;
  return canvas;
}

export const HeroStage: React.FC<HeroStageProps> = ({
  onNavigateSection,
  onSelectProject,
  onCopy,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spritesRef = useRef<HTMLCanvasElement[]>([]);
  const flowersRef = useRef<FlowerState[]>([]);
  const batchIdxRef = useRef<number>(0);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -999,
    y: -999,
    active: false,
  });
  const anchorRef = useRef<{ x: number; y: number; w: number; h: number }>({
    x: 520,
    y: 140,
    w: 110,
    h: 110,
  });
  const hoveredSlotFromListRef = useRef<number | null>(null);
  const activeSlotsRef = useRef<string>('');
  const labelStateRef = useRef<string>('');

  const [risoBg, setRisoBg] = useState<{
    tileUrl: string;
    baseHex: string;
    tileSizePx: string;
  }>({
    tileUrl: '',
    baseHex: '#157d3b',
    tileSizePx: '320px 320px',
  });
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 639px)').matches : false
  );
  const isMobileRef = useRef<boolean>(isMobile);
  const [batchIndex, setBatchIndex] = useState<number>(0);
  const [activeSlots, setActiveSlots] = useState<number[]>([0, 1]);
  const [caughtLabel, setCaughtLabel] = useState<SpriteLabelState>({
    projectIndex: 0,
    x: 0,
    y: 0,
    visible: false,
  });
  const [hoveredListSlot, setHoveredListSlot] = useState<number | null>(null);

  const measureHairBunAnchor = useCallback(() => {
    const container = containerRef.current;
    const img = portraitRef.current;
    if (!container || !img) return;

    const cRect = container.getBoundingClientRect();
    const iRect = img.getBoundingClientRect();
    if (iRect.width <= 0 || iRect.height <= 0) return;

    anchorRef.current = {
      x: iRect.left - cRect.left + iRect.width * 0.54,
      y: iRect.top - cRect.top + iRect.height * 0.135,
      w: iRect.width * 0.17,
      h: iRect.height * 0.13,
    };
  }, []);

  const handlePortraitLoad = useCallback(() => {
    measureHairBunAnchor();
    if (portraitRef.current) {
      const matched = buildSeamlessRisoBackground(portraitRef.current);
      if (matched) setRisoBg(matched);
    }
  }, [measureHairBunAnchor]);

  const spawnWave = useCallback((bIdx: number, staggerInitial: boolean) => {
    const batches = isMobileRef.current ? MOBILE_BATCHES : DESKTOP_BATCHES;
    const batch = batches[bIdx % batches.length];
    const anchor = anchorRef.current;
    const cW = containerRef.current?.clientWidth ?? 1280;
    const cH = containerRef.current?.clientHeight ?? 800;

    flowersRef.current = batch.map((projectIndex, slotIdx) => {
      const spreadX = (Math.random() - 0.5) * Math.max(58, anchor.w);
      const spreadY = (Math.random() - 0.5) * Math.max(42, anchor.h);

      let startX = anchor.x + spreadX;
      let startY = anchor.y + spreadY;
      let age = 0;
      let bloomDelay = slotIdx * 1.45 + Math.random() * 0.35;
      let opacity = 0;
      let scale = 0.25;

      if (staggerInitial) {
        // Distribute the opening wave cleanly along its breeze path so hero feels alive on arrival
        const progressList =
          batch.length === 3 ? [0.58, 0.34, 0.08] : [0.62, 0.42, 0.22, 0.04];
        const progress = progressList[slotIdx] ?? 0.2;
        if (isMobileRef.current) {
          startX -= progress * Math.min(cW * 0.44, 175);
          startY += progress * Math.min(cH * 0.44, 360);
        } else {
          startX += progress * Math.min(cW * 0.26, 320);
          startY += progress * Math.min(cH * 0.58, 460);
        }
        age = progress * 9 + 0.8;
        const isLast = slotIdx === batch.length - 1;
        bloomDelay = isLast ? 0.6 : 0;
        opacity = isLast ? 0.4 : 0.96;
        scale = isLast ? 0.72 : 1;
      }

      const mobile = isMobileRef.current;

      return {
        slotIndex: slotIdx,
        projectIndex,
        x: startX,
        y: startY,
        baseSpeedX: mobile
          ? -(16 + (slotIdx % 2) * 8 + Math.random() * 6)
          : 20 + (slotIdx % 3) * 6 + Math.random() * 6,
        baseSpeedY: mobile
          ? 32 + (slotIdx % 2) * 7 + Math.random() * 7
          : 36 + (slotIdx % 2) * 8 + Math.random() * 8,
        speedFactor: 1,
        angle: Math.random() * Math.PI * 2,
        spinSpeed: (slotIdx % 2 === 0 ? 1 : -1) * (0.28 + Math.random() * 0.26),
        phase: slotIdx * 1.45 + bIdx * 0.8,
        freq1: 0.7 + Math.random() * 0.28,
        freq2: 1.2 + Math.random() * 0.35,
        amp1: mobile ? 14 + Math.random() * 10 : 18 + Math.random() * 14,
        amp2: mobile ? 6 + Math.random() * 5 : 8 + Math.random() * 6,
        size: mobile
          ? slotIdx === 0
            ? 58
            : slotIdx === 1
            ? 54
            : 50
          : slotIdx === 0
          ? 72
          : slotIdx === 1
          ? 68
          : 62,
        scale,
        opacity,
        age,
        maxAge: 17 + slotIdx * 1.2,
        bloomDelay,
        spawnOffsetX: spreadX,
        spawnOffsetY: spreadY,
        caught: false,
        completed: false,
        hoverInfluence: 0,
        magX: 0,
        magY: 0,
        scaleVel: 0,
        rotFactor: 1,
        floatPhase: Math.random() * Math.PI * 2,
      };
    });
  }, []);

  useEffect(() => {
    // Handle cached image already complete before onLoad fires
    if (portraitRef.current?.complete) {
      handlePortraitLoad();
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    spritesRef.current = PROJECTS.map((p, idx) =>
      createCrayonFlowerSprite(p.flowerColor, p.flowerAccent, idx % 2 === 0 ? 5 : 6, idx + 11)
    );

    const resizeCanvas = () => {
      const container = containerRef.current;
      const canvas = canvasRef.current;
      if (!container || !canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = container.clientWidth;
      const h = container.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      measureHairBunAnchor();
    };

    resizeCanvas();
    const mq = window.matchMedia('(max-width: 639px)');
    isMobileRef.current = mq.matches;
    spawnWave(0, true);

    const handleMqChange = (e: MediaQueryListEvent) => {
      isMobileRef.current = e.matches;
      setIsMobile(e.matches);
      batchIdxRef.current = 0;
      setBatchIndex(0);
      hoveredSlotFromListRef.current = null;
      setHoveredListSlot(null);
      activeSlotsRef.current = '';
      labelStateRef.current = 'hidden';
      setCaughtLabel((prev) => ({ ...prev, visible: false }));
      spawnWave(0, true);
    };
    mq.addEventListener('change', handleMqChange);

    const ro = new ResizeObserver(() => {
      resizeCanvas();
    });
    if (containerRef.current) ro.observe(containerRef.current);
    if (portraitRef.current) ro.observe(portraitRef.current);

    let rafId = 0;
    let lastTime = performance.now();
    let waveTransitionCooldown = 0;

    const animate = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const container = containerRef.current;
      const canvas = canvasRef.current;
      if (!container || !canvas) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const w = container.clientWidth;
      const h = container.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const pointer = pointerRef.current;
      const listHoverSlot = hoveredSlotFromListRef.current;
      const flowers = flowersRef.current;

      // Continuous proximity aura: outer feels presence & gently decelerates; inner cradles cleanly
      const OUTER_AURA = 190;
      const INNER_CRADLE = 62;
      const LABEL_RADIUS = 104;

      let closestCaughtSlot = -1;
      let closestDist = LABEL_RADIUS;

      if (pointer.active) {
        for (let i = 0; i < flowers.length; i++) {
          const f = flowers[i];
          if (f.completed || f.opacity < 0.22) continue;
          const d = Math.hypot(pointer.x - f.x, pointer.y - f.y);
          if (d < closestDist) {
            closestDist = d;
            closestCaughtSlot = i;
          }
        }
      }

      const activeSet: number[] = [];
      let completedCount = 0;

      // Smoothstep helper for silky non-linear proximity curve
      const smoothstep = (t: number) => t * t * (3 - 2 * t);

      for (let i = 0; i < flowers.length; i++) {
        const f = flowers[i];
        if (f.completed) {
          completedCount++;
          continue;
        }

        // Compute continuous proximity influence [0..1]
        let targetInfluence = 0;
        let dxToPointer = 0;
        let dyToPointer = 0;
        if (i === listHoverSlot) {
          targetInfluence = 1;
        } else if (pointer.active && f.opacity >= 0.22) {
          dxToPointer = pointer.x - f.x;
          dyToPointer = pointer.y - f.y;
          const d = Math.hypot(dxToPointer, dyToPointer);
          if (d < OUTER_AURA) {
            const raw = 1 - Math.max(0, (d - INNER_CRADLE) / (OUTER_AURA - INNER_CRADLE));
            // Extra-silky cubic-quintic blend so deceleration starts whisper-softly
            targetInfluence = smoothstep(raw);
          }
        }

        // Asymmetric easing: gentler entry into hover, lingering silky release back into the breeze
        const influenceRate = targetInfluence > f.hoverInfluence ? 5.2 : 2.6;
        f.hoverInfluence +=
          (targetInfluence - f.hoverInfluence) * (1 - Math.exp(-influenceRate * dt));

        const isCaught = i === closestCaughtSlot || i === listHoverSlot;
        f.caught = isCaught;

        // Exponential ease-out curve for translational velocity (never freezes abruptly!)
        const targetSpeed = 0.02 + Math.pow(1 - f.hoverInfluence, 2.2) * 0.98;
        const speedRate = targetSpeed < f.speedFactor ? 5.6 : 2.1;
        f.speedFactor +=
          (targetSpeed - f.speedFactor) * (1 - Math.exp(-speedRate * dt));

        // Subtle buoyant lean toward cursor (max ~9px) like holding air beneath a petal
        const magActive =
          pointer.active && i !== listHoverSlot && f.hoverInfluence > 0.04;
        const distSafe = Math.max(24, Math.hypot(dxToPointer, dyToPointer));
        const targetMagX = magActive
          ? (dxToPointer / distSafe) * f.hoverInfluence * 9.5
          : 0;
        const targetMagY = magActive
          ? (dyToPointer / distSafe) * f.hoverInfluence * 9.5
          : 0;
        const magEase = 1 - Math.exp(-4.4 * dt);
        f.magX += (targetMagX - f.magX) * magEase;
        f.magY += (targetMagY - f.magY) * magEase;

        // Gentle breathing suspension bob while caught
        f.floatPhase += dt * (1.8 + f.hoverInfluence * 0.65);
        const floatBob = Math.sin(f.floatPhase) * 3.8 * f.hoverInfluence;

        // Smooth rotational momentum: wind-modulated sway while drifting, serene stillness when caught
        const targetRotFactor = 0.08 + Math.pow(1 - f.hoverInfluence, 1.8) * 0.92;
        f.rotFactor +=
          (targetRotFactor - f.rotFactor) * (1 - Math.exp(-3.8 * dt));

        if (!reducedMotion) {
          if (f.bloomDelay > 0) {
            f.bloomDelay -= dt;
            continue;
          }

          f.age += dt * (0.14 + 0.86 * f.speedFactor);

          const breezeWave = Math.sin(f.age * f.freq1 + f.phase);
          const swayX =
            breezeWave * f.amp1 +
            Math.sin(f.age * f.freq2 + f.phase * 0.6) * f.amp2;
          const swayY = Math.cos(f.age * 0.72 + f.phase) * 9.5;

          f.x += (f.baseSpeedX + swayX * 0.6) * dt * f.speedFactor;
          f.y += (f.baseSpeedY + swayY * 0.5) * dt * f.speedFactor;

          // Subtle aerodynamic tilt driven by horizontal breeze wave
          const breezeSpinMod = 0.65 + 0.7 * Math.cos(f.age * f.freq1 + f.phase);
          f.angle += f.spinSpeed * breezeSpinMod * dt * f.rotFactor;

          const fadeIn = Math.min(1, f.age / 1.25);
          const smoothFadeIn = smoothstep(fadeIn);
          const edgeFade =
            f.x > w + 20 || f.y > h - 18 || f.age > f.maxAge
              ? 0
              : Math.min(1, (w + 12 - f.x) / 140, (h - 18 - f.y) / 130);
          const targetOpacity = Math.max(0, Math.min(smoothFadeIn, edgeFade) * 0.98);
          f.opacity += (targetOpacity - f.opacity) * (1 - Math.exp(-5.6 * dt));

          // Critically-damped spring for silky, organic bloom & hover scale response
          const baseScale = 0.34 + smoothFadeIn * 0.66;
          const targetScale = baseScale + f.hoverInfluence * 0.24;
          const stiffness = 64;
          const damping = 13.5; // slight silkiness without robotic bounce
          const accel = (targetScale - f.scale) * stiffness - f.scaleVel * damping;
          f.scaleVel += accel * dt;
          f.scale = Math.max(0.2, f.scale + f.scaleVel * dt);

          // Mark finished once gracefully dissolved near edge or past lifecycle (wait for full wave)
          if (
            !isCaught &&
            f.hoverInfluence < 0.08 &&
            ((f.y > h - 22 && f.opacity < 0.04) ||
              (f.x > w + 16 && f.opacity < 0.04) ||
              (f.age > f.maxAge && f.opacity < 0.05))
          ) {
            f.completed = true;
            completedCount++;
            continue;
          }
        } else {
          const targetScale = 1 + f.hoverInfluence * 0.16;
          f.scale += (targetScale - f.scale) * (1 - Math.exp(-6 * dt));
          f.opacity = 0.96;
        }

        // Real-time index sync against the 4 visible slots
        if (closestCaughtSlot !== -1) {
          if (i === closestCaughtSlot) activeSet.push(i);
        } else if (listHoverSlot !== null) {
          if (i === listHoverSlot) activeSet.push(i);
        } else if (f.opacity > 0.62 && f.y > anchorRef.current.y - 6 && f.y < h - 40) {
          activeSet.push(i);
        }

        const sprite = spritesRef.current[f.projectIndex];
        if (!sprite || f.opacity <= 0.02) continue;

        const renderX = f.x + f.magX;
        const renderY = f.y + f.magY + floatBob;

        ctx.save();
        ctx.translate(renderX, renderY);
        ctx.rotate(f.angle);
        ctx.scale(f.scale, f.scale);

        // Softly interpolate drop shadow depth & spread with hover influence
        const lift = f.hoverInfluence;
        ctx.shadowColor = `rgba(5, 38, 19, ${(0.2 + lift * 0.24).toFixed(3)})`;
        ctx.shadowBlur = 11 + lift * 18;
        ctx.shadowOffsetY = 4 + lift * 10;

        ctx.globalAlpha = f.opacity;
        ctx.drawImage(sprite, -f.size / 2, -f.size / 2, f.size, f.size);
        ctx.restore();
      }

      // Advance to the next wave after all flowers in the current batch have fallen (3 on mobile, 4 on desktop)
      if (!reducedMotion && flowers.length > 0 && completedCount === flowers.length) {
        waveTransitionCooldown += dt;
        if (waveTransitionCooldown >= 0.45) {
          waveTransitionCooldown = 0;
          const batches = isMobileRef.current ? MOBILE_BATCHES : DESKTOP_BATCHES;
          const nextBatch = (batchIdxRef.current + 1) % batches.length;
          batchIdxRef.current = nextBatch;
          setBatchIndex(nextBatch);
          hoveredSlotFromListRef.current = null;
          setHoveredListSlot(null);
          spawnWave(nextBatch, false);
        }
      } else {
        waveTransitionCooldown = 0;
      }

      if (activeSet.length === 0 && flowers.length > 0) {
        let bestSlot = 0;
        let bestScore = -1;
        for (let i = 0; i < flowers.length; i++) {
          if (!flowers[i].completed && flowers[i].opacity > bestScore) {
            bestScore = flowers[i].opacity;
            bestSlot = i;
          }
        }
        if (bestScore > 0) activeSet.push(bestSlot);
      }

      const nextKey = activeSet.join(',');
      if (nextKey !== activeSlotsRef.current) {
        activeSlotsRef.current = nextKey;
        setActiveSlots(activeSet);
      }

      const activeLabelSlot =
        closestCaughtSlot !== -1 ? closestCaughtSlot : listHoverSlot ?? -1;
      if (
        activeLabelSlot !== -1 &&
        flowers[activeLabelSlot] &&
        !flowers[activeLabelSlot].completed &&
        flowers[activeLabelSlot].opacity > 0.1
      ) {
        const target = flowers[activeLabelSlot];
        const lx = target.x + target.magX;
        const ly = target.y + target.magY + Math.sin(target.floatPhase) * 3.8 * target.hoverInfluence;
        const nextLabelKey = `${target.projectIndex}:${Math.round(lx)}:${Math.round(ly)}:1`;
        if (nextLabelKey !== labelStateRef.current) {
          labelStateRef.current = nextLabelKey;
          setCaughtLabel({
            projectIndex: target.projectIndex,
            x: lx,
            y: ly,
            visible: true,
          });
        }
      } else if (labelStateRef.current !== 'hidden') {
        labelStateRef.current = 'hidden';
        setCaughtLabel((prev) => ({ ...prev, visible: false }));
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      mq.removeEventListener('change', handleMqChange);
    };
  }, [handlePortraitLoad, measureHairBunAnchor, spawnWave]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    let hitProjectIdx = -1;
    let bestD = 104;
    for (let i = 0; i < flowersRef.current.length; i++) {
      const f = flowersRef.current[i];
      if (f.completed || f.opacity < 0.2) continue;
      const d = Math.hypot(x - (f.x + f.magX), y - (f.y + f.magY));
      if (d < bestD) {
        bestD = d;
        hitProjectIdx = f.projectIndex;
      }
    }

    if (hitProjectIdx !== -1) {
      e.stopPropagation();
      onSelectProject(PROJECTS[hitProjectIdx]);
    }
  };

  const activeBatches = isMobile ? MOBILE_BATCHES : DESKTOP_BATCHES;
  const currentBatch = activeBatches[batchIndex % activeBatches.length];
  const caughtProject = PROJECTS[caughtLabel.projectIndex];
  const labelFlipLeft =
    containerRef.current && caughtLabel.x > containerRef.current.clientWidth - 260;

  return (
    <section
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleCanvasClick}
      style={{
        backgroundColor: risoBg.baseHex,
        backgroundImage: risoBg.tileUrl ? `url("${risoBg.tileUrl}")` : undefined,
        backgroundRepeat: risoBg.tileUrl ? 'repeat' : undefined,
        backgroundSize: risoBg.tileUrl ? risoBg.tileSizePx : undefined,
      }}
      className={`relative h-[100dvh] min-h-[640px] w-full overflow-hidden text-[#F7F4ED] select-none ${
        caughtLabel.visible ? 'cursor-pointer' : 'cursor-default'
      }`}
      aria-label="江书妍视觉设计师首屏主视觉"
    >
      {/* Subtle risograph fallback texture before exact background tile is sampled */}
      {!risoBg.tileUrl && (
        <div className="pointer-events-none absolute inset-0 riso-grain opacity-55" />
      )}

      {/* Enlarged Full-Bleed Extended 1:1 Portrait — mobile uses golden-ratio asymmetric framing (generous left emerald breathing space, back of hair softly overflowing right edge, comfortable clearance above bottom index); desktop unchanged */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        <div className="absolute left-[-11vw] top-[clamp(-38px,calc(100dvh_-_116.2vw_-_258px),58px)] w-[166vw] h-auto aspect-square translate-x-0 sm:w-auto sm:-top-[1svh] sm:h-[112dvh] lg:h-[115dvh] sm:left-[-4vw] md:left-[-2vw] lg:left-[0vw] xl:left-[3vw]">
          <img
            ref={portraitRef}
            src={HERO_ARTWORK_SRC}
            alt="江书妍个人作品集主视觉插画——翡翠绿底色与粉色发髻少女肖像（肩线已完整延展）"
            referrerPolicy="no-referrer"
            onLoad={handlePortraitLoad}
            className="h-full w-full object-contain object-top"
          />
          {/* Seamless mobile-only bottom dissolve into exact matched emerald background */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%] sm:hidden"
            style={{
              background: `linear-gradient(to top, ${risoBg.baseHex} 0%, ${risoBg.baseHex}cc 40%, transparent 100%)`,
            }}
          />
        </div>
      </div>

      {/* Gentle bottom-only scrim on narrow mobile screens for index legibility */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[36dvh] sm:hidden"
        style={{
          background: `linear-gradient(to top, ${risoBg.baseHex}f5 0%, ${risoBg.baseHex}b3 46%, transparent 100%)`,
        }}
      />

      {/* Interactive Cream-Edged Crayon Flower Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-20"
        aria-hidden="true"
      />

      {/* Top-Right Pill Navigation only (top-left name removed per request) */}
      <header
        onClick={(e) => e.stopPropagation()}
        className="relative z-30 flex items-center justify-end px-4 pt-5 sm:px-10 sm:pt-8 lg:px-12"
      >
        <nav
          aria-label="主导航"
          className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar"
        >
          {(
            [
              { key: 'redbook', label: 'REDBOOK' },
              { key: 'story', label: 'STORY' },
              { key: 'project', label: 'PROJECT' },
            ] as const
          ).map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => onNavigateSection(item.key)}
              className="rounded-full border border-[#F7F4ED]/55 bg-black/10 px-3 sm:px-4 py-1.5 font-mono text-[10px] sm:text-[11px] tracking-[0.12em] text-[#F7F4ED] whitespace-nowrap shrink-0 transition-colors hover:border-[#F7F4ED] hover:bg-[#F7F4ED]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F4ED] cursor-pointer"
            >
              {item.label}
            </button>
          ))}

          <button
            type="button"
            onClick={() => onNavigateSection('info')}
            className="rounded-full bg-[#F7F4ED] px-3.5 sm:px-5 py-1.5 font-mono text-[10px] sm:text-[11px] font-medium tracking-[0.12em] text-[#0b4f26] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F7A6C8] hover:text-[#17201B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F4ED] cursor-pointer"
          >
            INFO
          </button>
        </nav>
      </header>

      {/* Minimal Gallery Off-White Mini Label on Caught Flower */}
      {caughtProject && (
        <div
          style={{
            transform: `translate3d(${
              labelFlipLeft ? caughtLabel.x - 216 : caughtLabel.x + 44
            }px, ${Math.max(82, caughtLabel.y - 18) + (caughtLabel.visible ? 0 : 6)}px, 0)`,
            opacity: caughtLabel.visible ? 1 : 0,
            transition: 'opacity 260ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className="pointer-events-none absolute left-0 top-0 z-30 flex items-center gap-2 border border-[#17201B]/10 bg-[#FAF8F3] px-3 py-1.5 text-[#17201B] shadow-[0_12px_30px_rgba(6,38,19,0.28)]"
        >
          <span className="font-mono text-[11px] font-medium text-[#0E763B] tabular-nums">
            {caughtProject.index}
          </span>
          <span className="text-xs font-medium tracking-wide whitespace-nowrap">
            {caughtProject.heroLabel}
          </span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#C61A18] shrink-0" />
        </div>
      )}

      {/* Restrained Right-Hand Editorial Column — 4 cycling items on desktop, 3 on mobile */}
      <aside
        onClick={(e) => e.stopPropagation()}
        aria-label="项目索引联动导航"
        className="absolute bottom-6 right-6 left-6 z-30 flex flex-col items-stretch sm:left-auto sm:bottom-10 sm:right-10 sm:w-[264px] lg:bottom-12 lg:right-12 lg:w-[276px]"
      >
        <h1 className="font-serif text-[18px] sm:text-[21px] lg:text-[22px] leading-[1.28] tracking-[-0.005em] text-[#F7F4ED] text-balance">
          Every flower carries a project.
          <br />
          Catch one before it falls.
        </h1>

        <p className="mt-3 sm:mt-4 font-mono text-[9.5px] tracking-[0.16em] text-[#F7F4ED]/50">
          BLOOMING NOW · UP NEXT
        </p>

        <div
          key={`${isMobile ? 'm' : 'd'}-${batchIndex}`}
          className="mt-1.5 sm:mt-2 border-t border-[#F7F4ED]/25 animate-page-fade"
        >
          {currentBatch.map((projectIdx, slotIdx) => {
            const project = PROJECTS[projectIdx];
            const isHighlighted =
              hoveredListSlot === slotIdx ||
              (hoveredListSlot === null && activeSlots.includes(slotIdx));

            return (
              <button
                key={`${batchIndex}-${project.id}`}
                type="button"
                onMouseEnter={() => {
                  hoveredSlotFromListRef.current = slotIdx;
                  setHoveredListSlot(slotIdx);
                }}
                onMouseLeave={() => {
                  hoveredSlotFromListRef.current = null;
                  setHoveredListSlot(null);
                }}
                onClick={() => onSelectProject(project)}
                style={{ opacity: isHighlighted ? 1 : 0.35 }}
                className="group flex w-full items-center justify-between gap-3 border-b border-[#F7F4ED]/22 py-2 sm:py-2.5 text-left text-[#F7F4ED] transition-opacity duration-200 hover:!opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F4ED] cursor-pointer"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span className="font-mono text-[10.5px] tabular-nums text-[#F7F4ED]/80 shrink-0">
                    {project.index}
                  </span>
                  <span className="font-mono text-[10.5px] sm:text-[11px] font-medium tracking-[0.08em] truncate transition-transform duration-200 group-hover:translate-x-0.5">
                    {project.heroLabel}
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className={`h-2.5 w-2 rounded-full shrink-0 transition-all duration-200 ${
                    isHighlighted
                      ? 'bg-[#F7F4ED] scale-105'
                      : 'border border-[#F7F4ED]/70 bg-transparent'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div className="mt-3 sm:mt-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onCopy(DESIGNER_PROFILE.email, '邮箱')}
            className="font-mono text-[10px] sm:text-[10.5px] tracking-[0.06em] text-[#F7F4ED]/82 underline underline-offset-4 transition-colors hover:text-[#F7A6C8] cursor-pointer truncate"
          >
            {DESIGNER_PROFILE.email}
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('project')}
            className="inline-flex items-center gap-1 font-mono text-[9.5px] tracking-[0.12em] text-[#F7F4ED]/72 transition-colors hover:text-[#F7A6C8] whitespace-nowrap shrink-0 cursor-pointer"
          >
            ARCHIVE
            <ArrowUpRight className="h-3 w-3" />
          </button>
        </div>
      </aside>
    </section>
  );
};
