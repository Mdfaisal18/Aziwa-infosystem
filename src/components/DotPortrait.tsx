import { useEffect, useRef } from 'react';

interface DotPortraitProps {
  src: string;
  /** When true the dots grow until they become the photograph. */
  resolved: boolean;
}

const CELL = 9;
const DURATION = 620;

/**
 * Draws a photo as a red dot pattern (dot size = darkness) that resolves
 * into the original photograph. Decorative: the caller supplies the text.
 */
export function DotPortrait({ src, resolved }: DotPortraitProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const target = useRef(resolved ? 1 : 0);
  const wake = useRef<() => void>(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const img = new Image();
    let photo: HTMLCanvasElement | null = null;
    let dots: { x: number; y: number; r: number }[] = [];
    let w = 0;
    let h = 0;
    let progress = target.current;
    let frame = 0;
    let last = 0;

    const layout = () => {
      if (!img.naturalWidth || !canvas.clientWidth) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // object-fit: cover, biased towards the face
      const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const iw = img.naturalWidth * scale;
      const ih = img.naturalHeight * scale;
      const ix = (w - iw) / 2;
      const iy = (h - ih) * 0.25;
      photo = document.createElement('canvas');
      photo.width = canvas.width;
      photo.height = canvas.height;
      const pctx = photo.getContext('2d')!;
      pctx.scale(dpr, dpr);
      pctx.drawImage(img, ix, iy, iw, ih);

      const cols = Math.ceil(w / CELL);
      const rows = Math.ceil(h / CELL);
      const probe = document.createElement('canvas');
      probe.width = cols;
      probe.height = rows;
      const sctx = probe.getContext('2d', { willReadFrequently: true })!;
      sctx.drawImage(photo, 0, 0, cols, rows);
      const { data } = sctx.getImageData(0, 0, cols, rows);
      dots = [];
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const o = (j * cols + i) * 4;
          const lum = (data[o] * 0.3 + data[o + 1] * 0.59 + data[o + 2] * 0.11) / 255;
          dots.push({
            x: (i + 0.5) * CELL,
            y: (j + 0.5) * CELL,
            r: Math.pow(Math.max(0, 1.02 - lum), 0.75) * CELL * 0.56,
          });
        }
      }
      paint();
    };

    const paint = () => {
      if (!photo) return;
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, w, h);
      if (progress >= 1) {
        ctx.drawImage(photo, 0, 0, w, h);
        return;
      }
      ctx.beginPath();
      for (const d of dots) {
        // The change sweeps down the portrait from the top.
        const t = Math.min(1, Math.max(0, progress * 1.6 - (d.y / h) * 0.6));
        const r = d.r + (CELL * 0.76 - d.r) * t;
        if (r < 0.35) continue;
        ctx.moveTo(d.x + r, d.y);
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
      }
      ctx.fillStyle = '#a60022';
      ctx.fill();
      ctx.globalCompositeOperation = 'source-atop';
      ctx.globalAlpha = progress;
      ctx.drawImage(photo, 0, 0, w, h);
    };

    const step = (now: number) => {
      frame = 0;
      const dt = Math.min(40, now - last || 16);
      last = now;
      const goal = target.current;
      const delta = reduced.matches ? 1 : dt / DURATION;
      progress = goal > progress ? Math.min(goal, progress + delta) : Math.max(goal, progress - delta);
      paint();
      if (progress !== goal) frame = requestAnimationFrame(step);
    };
    wake.current = () => {
      if (!frame && photo) frame = requestAnimationFrame(step);
      else if (!photo) progress = target.current;
    };

    img.onload = layout;
    img.src = src;
    const ro = new ResizeObserver(layout);
    ro.observe(canvas);
    return () => {
      img.onload = null;
      cancelAnimationFrame(frame);
      ro.disconnect();
      wake.current = () => {};
    };
  }, [src]);

  useEffect(() => {
    target.current = resolved ? 1 : 0;
    wake.current();
  }, [resolved]);

  return <canvas ref={canvasRef} aria-hidden="true" className="block h-full w-full" />;
}
