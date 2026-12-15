import React, { useEffect, useRef, useState } from 'react';

/** Live top scroll-progress bar */
export const ScrollProgressBar: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      setProgress(maxScroll > 0 ? Math.min(100, (scrollTop / maxScroll) * 100) : 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div className="scroll-progress-track" aria-hidden="true">
      <div className="scroll-progress-fill" style={{ width: `${progress}%` }} />
    </div>
  );
};

/** Subtle editorial cursor follower ring for desktop fine-pointer devices */
export const CursorFollower: React.FC = () => {
  const ringRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const tick = () => {
      currentX += (targetX - currentX) * 0.2;
      currentY += (targetY - currentY) * 0.2;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setActive(true);
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('button, a, input, textarea, [role="button"], .tilt-card')
      );
      setHovered(interactive);
    };

    const onLeave = () => setActive(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div
      ref={ringRef}
      className={`cursor-ring ${active ? 'is-visible' : ''} ${hovered ? 'is-hovered' : ''}`}
      aria-hidden="true"
    />
  );
};

/** Interactive constellation node-mesh canvas reacting to cursor proximity */
export const ConstellationCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let rafId = 0;
    const mouse = { x: -999, y: -999 };

    const nodes = Array.from({ length: 28 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41) % 100) / 100,
      vx: (((i % 5) - 2) * 0.00045) || 0.0003,
      vy: ((((i + 2) % 5) - 2) * 0.00045) || -0.00025,
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onMouseLeave = () => {
      mouse.x = -999;
      mouse.y = -999;
    };

    canvas.parentElement?.addEventListener('mousemove', onMouseMove, { passive: true });
    canvas.parentElement?.addEventListener('mouseleave', onMouseLeave);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!reduced) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0.03 || n.x > 0.97) n.vx *= -1;
          if (n.y < 0.05 || n.y > 0.95) n.vy *= -1;
        }

        const px = n.x * width;
        const py = n.y * height;

        // Subtle attraction toward pointer
        const dxm = mouse.x - px;
        const dym = mouse.y - py;
        const distM = Math.hypot(dxm, dym);
        if (distM < 140 && distM > 1) {
          ctx.strokeStyle = `rgba(231, 221, 208, ${(1 - distM / 140) * 0.48})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const mx = m.x * width;
          const my = m.y * height;
          const dist = Math.hypot(px - mx, py - my);
          if (dist < 115) {
            ctx.strokeStyle = `rgba(231, 221, 208, ${(1 - dist / 115) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(mx, my);
            ctx.stroke();
          }
        }

        ctx.fillStyle = distM < 140 ? '#E7DDD0' : 'rgba(231, 221, 208, 0.55)';
        ctx.beginPath();
        ctx.arc(px, py, distM < 140 ? 2.6 : 1.7, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      canvas.parentElement?.removeEventListener('mousemove', onMouseMove);
      canvas.parentElement?.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="constellation-canvas" aria-hidden="true" />;
};

/** 3D perspective tilt card with dynamic specular sheen */
interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export const TiltCard: React.FC<TiltCardProps> = ({ children, className = '', style, ...rest }) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sx: 50, sy: 50, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - ny) * 8,
      ry: (nx - 0.5) * 10,
      sx: nx * 100,
      sy: ny * 100,
      active: true,
    });
  };

  const reset = () => setTilt({ rx: 0, ry: 0, sx: 50, sy: 50, active: false });

  return (
    <div
      className={`tilt-card ${tilt.active ? 'is-tilting' : ''} ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={
        {
          ...style,
          transform: tilt.active
            ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-4px)`
            : undefined,
          '--sheen-x': `${tilt.sx}%`,
          '--sheen-y': `${tilt.sy}%`,
        } as React.CSSProperties
      }
      {...rest}
    >
      <span className="tilt-sheen" aria-hidden="true" />
      {children}
    </div>
  );
};

/** Cycling kinetic badge */
const CYCLE_PHRASES = [
  'BRAND SYSTEMS + IDENTITY',
  'WEB LAB + LIVE CODE',
  'SEARCH + AI DISCOVERY',
  'WHATSAPP + CRM AUTOMATION',
  'CONTENT + CULTURE ENGINE',
];

export const KineticCycleBadge: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % CYCLE_PHRASES.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="kinetic-cycle-badge" aria-live="polite">
      <span className="pulse-dot" />
      <span key={index} className="kinetic-word">
        {CYCLE_PHRASES[index]}
      </span>
    </div>
  );
};
