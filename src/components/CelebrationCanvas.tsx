import React, { useEffect, useRef } from 'react';

export interface CelebrationBurst {
  id: number;
  intensity?: 'soft' | 'grand';
}

interface CelebrationCanvasProps {
  burst: CelebrationBurst | null;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vRot: number;
  opacity: number;
  shape: 'rect' | 'circle' | 'star';
}

const PALETTE = [
  '#B5337A', // Strawberry Mentos magenta
  '#D63830', // KitKat crimson
  '#7C65AD', // Watercolor Happy lavender
  '#527BB8', // Sky periwinkle
  '#E09F3E', // Warm gift gold
  '#E87A90', // Soft rose
];

export const CelebrationCanvas: React.FC<CelebrationCanvasProps> = ({ burst }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!burst) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const count = burst.intensity === 'grand' ? 75 : 32;
    const originX = canvas.width / 2;
    const originY = burst.intensity === 'grand' ? canvas.height * 0.38 : canvas.height * 0.48;

    const shapes: Particle['shape'][] = ['rect', 'circle', 'star'];

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (burst.intensity === 'grand' ? 4 : 2.5) + Math.random() * 6.5;
      particlesRef.current.push({
        x: originX + (Math.random() - 0.5) * 90,
        y: originY + (Math.random() - 0.5) * 40,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.2,
        size: 4 + Math.random() * 6,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.16,
        opacity: 1,
        shape: shapes[Math.floor(Math.random() * shapes.length)],
      });
    }

    const animate = () => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const next: Particle[] = [];

      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.14; // gentle gravity
        p.vx *= 0.99;
        p.rotation += p.vRot;
        p.opacity -= 0.011;

        if (p.opacity > 0.02 && p.y < canvas.height + 40) {
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.opacity);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;

          if (p.shape === 'circle') {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.48, 0, Math.PI * 2);
            ctx.fill();
          } else if (p.shape === 'star') {
            ctx.beginPath();
            const r = p.size * 0.65;
            for (let s = 0; s < 4; s++) {
              const a = (s * Math.PI) / 2;
              ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
              ctx.lineTo(Math.cos(a + Math.PI / 4) * (r * 0.35), Math.sin(a + Math.PI / 4) * (r * 0.35));
            }
            ctx.closePath();
            ctx.fill();
          } else {
            ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
          }

          ctx.restore();
          next.push(p);
        }
      }

      particlesRef.current = next;
      if (next.length > 0) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        rafRef.current = null;
      }
    };

    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(animate);
    }
  }, [burst]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
};
