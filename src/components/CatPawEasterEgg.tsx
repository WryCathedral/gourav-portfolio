'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, X, RotateCcw } from 'lucide-react';

interface PawStamp {
  id: number;
  pageX: number;
  pageY: number;
  rotation: number;
  scale: number;
  color: string;
}

interface ActiveArmSwipe {
  id: number;
  targetX: number;
  targetY: number;
  startX: number;
  startY: number;
  angleDeg: number;
  phase: 'reaching' | 'retracting';
}

export default function CatPawEasterEgg() {
  const [active, setActive] = useState(false);
  const [stamps, setStamps] = useState<PawStamp[]>([]);
  const [swipes, setSwipes] = useState<ActiveArmSwipe[]>([]);
  const [muted, setMuted] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const mutedRef = useRef(false);
  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  const playMeow = () => {
    if (mutedRef.current) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx();
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume();

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      // Playful randomized kitty meow / chirp pitch!
      const pitchShift = 0.9 + Math.random() * 0.25;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520 * pitchShift, now);
      osc.frequency.exponentialRampToValueAtTime(860 * pitchShift, now + 0.08);
      osc.frequency.exponentialRampToValueAtTime(420 * pitchShift, now + 0.24);

      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.16, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.005, now + 0.26);

      osc.start(now);
      osc.stop(now + 0.27);
    } catch (e) {}
  };

  const triggerPawAt = (clientX: number, clientY: number, pageX: number, pageY: number) => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Pick closest viewport edge so Neko's paw reaches naturally onto target!
    const distLeft = clientX;
    const distRight = vw - clientX;
    const distBottom = vh - clientY;
    const distTop = clientY;
    const minDist = Math.min(distLeft, distRight, distBottom, distTop);

    let startX = clientX;
    let startY = vh + 140;
    if (minDist === distLeft) {
      startX = -140;
      startY = clientY + (Math.random() - 0.5) * 90;
    } else if (minDist === distRight) {
      startX = vw + 140;
      startY = clientY + (Math.random() - 0.5) * 90;
    } else if (minDist === distTop) {
      startX = clientX + (Math.random() - 0.5) * 90;
      startY = -140;
    } else {
      startX = clientX + (Math.random() - 0.5) * 90;
      startY = vh + 140;
    }

    // Vector from arm start -> cursor target; rotate paw SVG (top-pointing by default) along travel vector
    const dx = clientX - startX;
    const dy = clientY - startY;
    const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;

    const swipeId = Date.now() + Math.random();
    const newSwipe: ActiveArmSwipe = {
      id: swipeId,
      targetX: clientX,
      targetY: clientY,
      startX,
      startY,
      angleDeg,
      phase: 'reaching',
    };

    setSwipes((prev) => [...prev, newSwipe]);
    playMeow();

    // Stamp footprint right as paw lands (~140ms)
    setTimeout(() => {
      const palette = ['#4B5563', '#374151', '#1A2421', '#57534E'];
      const pickedColor = palette[Math.floor(Math.random() * palette.length)];
      setStamps((prev) => [
        ...prev,
        {
          id: swipeId,
          pageX,
          pageY,
          rotation: angleDeg + (Math.random() - 0.5) * 18,
          scale: 0.88 + Math.random() * 0.28,
          color: pickedColor,
        },
      ]);

      // Begin retraction right after stamp!
      setSwipes((prev) =>
        prev.map((s) => (s.id === swipeId ? { ...s, phase: 'retracting' } : s))
      );
    }, 150);

    // Clean up arm element after retract completes
    setTimeout(() => {
      setSwipes((prev) => prev.filter((s) => s.id !== swipeId));
    }, 420);
  };

  // Listen for custom global activation event (from Navbar / Bio Paw button)
  useEffect(() => {
    const handleActivate = () => {
      setActive(true);
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const cx = vw * 0.55;
      const cy = vh * 0.42;
      triggerPawAt(cx, cy, cx + window.scrollX, cy + window.scrollY);
    };

    window.addEventListener('activate-cat-paws', handleActivate);
    return () => window.removeEventListener('activate-cat-paws', handleActivate);
  }, []);

  // Capture clicks anywhere on the page while Paw Mode is active
  useEffect(() => {
    if (!active) return;

    const handleDocClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.closest('[data-paw-control="true"]')) {
        return; // Allow clicking HUD controls cleanly
      }
      e.preventDefault();
      e.stopPropagation();
      triggerPawAt(e.clientX, e.clientY, e.pageX, e.pageY);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActive(false);
        setStamps([]);
        setSwipes([]);
      }
    };

    document.addEventListener('click', handleDocClick, { capture: true });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleDocClick, { capture: true });
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [active]);

  if (!active && stamps.length === 0 && swipes.length === 0) {
    return null;
  }

  return (
    <>
      {/* Full-Document Non-Blocking Paw Print Overlay */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden z-[55]"
        style={{ height: '100%' }}
        aria-hidden="true"
      >
        <svg className="hidden">
          <defs>
            <filter id="neko-paw-chalk" x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence type="fractalNoise" baseFrequency="0.18" numOctaves="3" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
        </svg>

        {stamps.map((stamp) => (
          <div
            key={stamp.id}
            style={{
              position: 'absolute',
              left: stamp.pageX,
              top: stamp.pageY,
              transform: `translate(-50%, -50%) rotate(${stamp.rotation}deg) scale(${stamp.scale})`,
              opacity: 0.72,
              filter: 'url(#neko-paw-chalk)',
            }}
            className="animate-in zoom-in-75 duration-150"
          >
            {/* Textured Cat Paw Stamp */}
            <svg width="78" height="78" viewBox="0 0 100 100" fill={stamp.color}>
              {/* 4 Cute Oval Toe Beans */}
              <ellipse cx="22" cy="40" rx="9" ry="12.5" transform="rotate(-22 22 40)" />
              <ellipse cx="40" cy="24" rx="9.2" ry="13.2" transform="rotate(-7 40 24)" />
              <ellipse cx="60" cy="24" rx="9.2" ry="13.2" transform="rotate(7 60 24)" />
              <ellipse cx="78" cy="40" rx="9" ry="12.5" transform="rotate(22 78 40)" />
              {/* Main Heart-Shaped Metacarpal Pad */}
              <path d="M50 42 C34 42, 23 56, 27 72 C30 81, 39 81, 45 77 C48 75, 52 75, 55 77 C61 81, 70 81, 73 72 C77 56, 66 42, 50 42 Z" />
            </svg>
          </div>
        ))}
      </div>

      {/* Reaching / Retracting Furry Neko Cat Paws (Viewport Fixed Layer) */}
      <div className="pointer-events-none fixed inset-0 z-[75] overflow-hidden" aria-hidden="true">
        {swipes.map((swipe) => (
          <SwipingCatArm key={swipe.id} swipe={swipe} />
        ))}
      </div>

      {/* Google-Style Bottom-Center Exit & Control Bar */}
      {active && (
        <div
          data-paw-control="true"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[80] flex items-center gap-2 bg-forest-900 text-white border-2 border-white/90 px-3 py-2 rounded-full shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-200"
        >
          <span className="text-xs font-mono font-bold px-2 flex items-center gap-1.5">
            <span>🐾</span>
            <span>Click anywhere ({stamps.length})</span>
          </span>

          <button
            data-paw-control="true"
            onClick={() => setMuted(!muted)}
            className="p-2 bg-white/15 hover:bg-white/25 rounded-full transition"
            title={muted ? 'Unmute Meow' : 'Mute Meow'}
            aria-label={muted ? 'Unmute Meow' : 'Mute Meow'}
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          {stamps.length > 0 && (
            <button
              data-paw-control="true"
              onClick={() => setStamps([])}
              className="p-2 bg-white/15 hover:bg-white/25 rounded-full transition"
              title="Clear paw prints"
              aria-label="Clear paw prints"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}

          <button
            data-paw-control="true"
            onClick={() => {
              setActive(false);
              setStamps([]);
              setSwipes([]);
            }}
            className="p-2 bg-sienna-600 hover:bg-sienna-500 text-white rounded-full border border-white/40 transition shadow-sm"
            title="Clear & Exit Paw Mode (Esc)"
            aria-label="Exit Cat Paw Mode"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </>
  );
}

function SwipingCatArm({ swipe }: { swipe: ActiveArmSwipe }) {
  const [atTarget, setAtTarget] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setAtTarget(true);
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const currentX = swipe.phase === 'retracting' ? swipe.startX : atTarget ? swipe.targetX : swipe.startX;
  const currentY = swipe.phase === 'retracting' ? swipe.startY : atTarget ? swipe.targetY : swipe.startY;

  return (
    <div
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        transform: `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -22%) rotate(${swipe.angleDeg}deg)`,
        transition: 'transform 155ms cubic-bezier(0.22, 1, 0.36, 1)',
        transformOrigin: 'center 22%',
      }}
    >
      {/* Furry Neko Black Cat Arm & White-Tipped Pink Toe-Bean Paw */}
      <svg width="110" height="240" viewBox="0 0 110 240" fill="none">
        {/* Fluffy Black Cat Arm */}
        <path
          d="M25 240 L22 108 C22 72, 16 55, 22 38 C28 18, 45 10, 55 10 C65 10, 82 18, 88 38 C94 55, 88 72, 88 108 L85 240 Z"
          fill="#1F2937"
          stroke="#111827"
          strokeWidth="3.5"
        />
        {/* Fluffy White Sock Cuff Matching Cat Neko! */}
        <path
          d="M23 78 C32 72, 42 78, 55 74 C68 78, 78 72, 87 78 C91 62, 92 46, 86 35 C79 18, 66 12, 55 12 C44 12, 31 18, 24 35 C18 46, 19 62, 23 78 Z"
          fill="#F9FAFB"
        />
        {/* Toe Separators */}
        <path d="M36 26 Q38 38 42 42" stroke="#D1D5DB" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M55 15 L55 34" stroke="#D1D5DB" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M74 26 Q72 38 68 42" stroke="#D1D5DB" strokeWidth="2.5" strokeLinecap="round" />

        {/* Cute Pink Toe Beans */}
        <ellipse cx="30" cy="40" rx="6.5" ry="9" transform="rotate(-20 30 40)" fill="#F472B6" />
        <ellipse cx="45" cy="27" rx="7" ry="9.5" transform="rotate(-6 45 27)" fill="#F472B6" />
        <ellipse cx="65" cy="27" rx="7" ry="9.5" transform="rotate(6 65 27)" fill="#F472B6" />
        <ellipse cx="80" cy="40" rx="6.5" ry="9" transform="rotate(20 80 40)" fill="#F472B6" />
        {/* Pink Main Pad */}
        <path
          d="M55 43 C42 43, 33 53, 36 65 C39 72, 46 72, 51 69 C53 67.5, 57 67.5, 59 69 C64 72, 71 72, 74 65 C77 53, 68 43, 55 43 Z"
          fill="#F472B6"
        />
      </svg>
    </div>
  );
}
