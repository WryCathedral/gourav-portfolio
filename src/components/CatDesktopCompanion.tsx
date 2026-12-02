'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, Volume2, VolumeX, ChevronDown } from 'lucide-react';

type Mood = 'happy' | 'sleepy' | 'ignored' | 'angry' | 'excited';
type ActionState = 'walking' | 'sitting_button' | 'hiding' | 'sleeping' | 'chasing' | 'posing';
type ToyMode = 'none' | 'laser';

interface FloatingParticle {
  id: number;
  x: number;
  y: number;
  text: string;
  color: string;
}

const MOOD_META: Record<
  Mood,
  { label: string; emoji: string; badgeClass: string; quote: string }
> = {
  happy: {
    label: 'Happy',
    emoji: '💖',
    badgeClass: 'bg-rose-100 text-rose-900 border-rose-400',
    quote: 'Purr~ So happy! 💖',
  },
  sleepy: {
    label: 'Sleepy',
    emoji: '💤',
    badgeClass: 'bg-indigo-100 text-indigo-900 border-indigo-400',
    quote: 'Zzz... cozy nap 💤',
  },
  ignored: {
    label: 'Ignored',
    emoji: '😒',
    badgeClass: 'bg-slate-200 text-slate-900 border-slate-400',
    quote: 'Hmph... facing the wall 😒',
  },
  angry: {
    label: 'Angry',
    emoji: '💢',
    badgeClass: 'bg-red-100 text-red-900 border-red-500',
    quote: 'Pay attention to me! 💢',
  },
  excited: {
    label: 'Excited',
    emoji: '✨',
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-500',
    quote: 'Ooh! Ready to explore! ✨',
  },
};

const MOOD_LIST: Mood[] = ['happy', 'sleepy', 'ignored', 'angry', 'excited'];

export default function CatDesktopCompanion() {
  // Cat starts off-screen until visitor clicks Cat Playground bar
  const [visible, setVisible] = useState(false);
  const [dockOpen, setDockOpen] = useState(false);
  const [muted, setMuted] = useState(false);

  const [mood, setMood] = useState<Mood>('happy');
  const [action, setAction] = useState<ActionState>('walking');
  const [statusNote, setStatusNote] = useState<string>('Click bar to wake kitty 🐾');
  const [toyMode, setToyMode] = useState<ToyMode>('none');

  const [renderState, setRenderState] = useState({
    x: 120,
    y: 420,
    facingRight: true,
    spriteSrc: './neko_run/cat_run_01.png',
    isHiding: false,
    bobY: 0,
  });

  const [laserPos, setLaserPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: -100,
    y: -100,
    visible: false,
  });

  const [particles, setParticles] = useState<FloatingParticle[]>([]);

  const simRef = useRef({
    x: 90,
    y: 420,
    targetX: 280,
    targetY: 420,
    facingRight: true,
    frameTick: 0,
    poseTick: 0,
    mood: 'happy' as Mood,
    action: 'walking' as ActionState,
    actionTimer: 220,
    lastUserActivityTime: Date.now(),
    lastCatInteractionTime: Date.now(),
    lastScrollSection: 'about',
    moodLockUntil: 0,
    laser: { x: -100, y: -100, active: false },
  });

  const audioCtxRef = useRef<AudioContext | null>(null);
  const mutedRef = useRef(false);
  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  const playCatSound = (kind: 'purr' | 'meow' | 'pounce' | 'hiss') => {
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

      if (kind === 'purr') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(780, now + 0.12);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.005, now + 0.16);
        osc.start(now);
        osc.stop(now + 0.17);
      } else if (kind === 'pounce') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(640, now);
        osc.frequency.exponentialRampToValueAtTime(980, now + 0.08);
        gain.gain.setValueAtTime(0.13, now);
        gain.gain.exponentialRampToValueAtTime(0.005, now + 0.12);
        osc.start(now);
        osc.stop(now + 0.13);
      } else if (kind === 'hiss') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(340, now);
        osc.frequency.linearRampToValueAtTime(220, now + 0.14);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.004, now + 0.15);
        osc.start(now);
        osc.stop(now + 0.16);
      } else {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(500, now);
        osc.frequency.exponentialRampToValueAtTime(840, now + 0.08);
        osc.frequency.exponentialRampToValueAtTime(420, now + 0.22);
        gain.gain.setValueAtTime(0.13, now);
        gain.gain.exponentialRampToValueAtTime(0.005, now + 0.24);
        osc.start(now);
        osc.stop(now + 0.25);
      }
    } catch (e) {}
  };

  const spawnParticle = (x: number, y: number, text: string, color = '#E11D48') => {
    const id = Date.now() + Math.random();
    setParticles((prev) => [...prev.slice(-6), { id, x, y, text, color }]);
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => p.id !== id));
    }, 950);
  };

  const triggerMood = (newMood: Mood, customNote?: string, lockMs = 0) => {
    const s = simRef.current;
    s.mood = newMood;
    setMood(newMood);
    setStatusNote(customNote || MOOD_META[newMood].quote);
    if (lockMs > 0) {
      s.moodLockUntil = Date.now() + lockMs;
    }
  };

  const summonCatFromPlayground = () => {
    const s = simRef.current;
    const vh = window.innerHeight;
    s.lastUserActivityTime = Date.now();
    s.lastCatInteractionTime = Date.now();
    if (!visible) {
      s.x = 110;
      s.y = Math.max(120, vh - 335);
      s.targetX = Math.min(window.innerWidth - 150, 340);
      s.targetY = Math.max(140, vh - 300);
      s.facingRight = true;
      s.action = 'walking';
      setAction('walking');
      setVisible(true);
      triggerMood('excited', 'Sprang onto screen! ✨', 3500);
      playCatSound('meow');
      spawnParticle(128, Math.max(100, vh - 350), '🐾');
      spawnParticle(152, Math.max(88, vh - 364), '✨');
    }
    setDockOpen(true);
  };

  const closePlayground = () => {
    setDockOpen(false);
    setVisible(false);
    setToyMode('none');
    simRef.current.laser.active = false;
    setLaserPos((p) => ({ ...p, visible: false }));
  };

  const toggleLaserMode = () => {
    const next = toyMode === 'laser' ? 'none' : 'laser';
    setToyMode(next);
    const s = simRef.current;
    s.laser.active = next === 'laser';
    s.lastCatInteractionTime = Date.now();
    s.lastUserActivityTime = Date.now();
    if (!visible) setVisible(true);

    if (next === 'laser') {
      s.action = 'chasing';
      setAction('chasing');
      triggerMood('excited', 'Chase the red dot! 🔴', 3200);
      playCatSound('meow');
    } else {
      setLaserPos((p) => ({ ...p, visible: false }));
      s.action = 'posing';
      setAction('posing');
      s.actionTimer = 180;
      triggerMood('happy', 'Caught the dot! 💖', 2600);
    }
  };

  const handlePetCat = () => {
    const s = simRef.current;
    s.lastCatInteractionTime = Date.now();
    s.lastUserActivityTime = Date.now();
    s.action = 'posing';
    s.actionTimer = 190;
    setAction('posing');
    triggerMood('happy', 'Purr~ Happy Kitty! 💖', 4500);
    playCatSound('purr');
    spawnParticle(s.x + 30, s.y - 12, '💖');
    spawnParticle(s.x + 54, s.y - 26, '✨');
  };

  const applyMoodShowcase = (selectedMood: Mood) => {
    const s = simRef.current;
    s.lastUserActivityTime = Date.now();
    s.lastCatInteractionTime = Date.now();
    if (!visible) setVisible(true);

    if (s.laser.active) {
      s.laser.active = false;
      setToyMode('none');
      setLaserPos((p) => ({ ...p, visible: false }));
    }

    s.targetX = s.x;
    s.targetY = s.y;
    s.actionTimer = 260;

    if (selectedMood === 'sleepy') {
      s.action = 'sleeping';
      setAction('sleeping');
      triggerMood('sleepy', MOOD_META.sleepy.quote, 6000);
      spawnParticle(s.x + 38, s.y - 14, '💤', '#4338CA');
    } else if (selectedMood === 'angry') {
      s.action = 'posing';
      setAction('posing');
      triggerMood('angry', MOOD_META.angry.quote, 5500);
      playCatSound('hiss');
      spawnParticle(s.x + 36, s.y - 18, '💢', '#DC2626');
    } else if (selectedMood === 'ignored') {
      s.action = 'posing';
      setAction('posing');
      triggerMood('ignored', MOOD_META.ignored.quote, 5500);
      spawnParticle(s.x + 34, s.y - 14, '😒', '#475569');
    } else if (selectedMood === 'excited') {
      s.action = 'posing';
      setAction('posing');
      triggerMood('excited', MOOD_META.excited.quote, 5000);
      playCatSound('pounce');
      spawnParticle(s.x + 34, s.y - 16, '✨', '#D97706');
    } else {
      handlePetCat();
    }
  };

  // Monitor User Activity for Organic Mood System (Happy / Sleepy / Ignored / Angry / Excited)
  useEffect(() => {
    if (!visible) return;

    const markActive = (e?: Event) => {
      const s = simRef.current;
      s.lastUserActivityTime = Date.now();

      if (e && e.type === 'mousemove' && s.laser.active) {
        const me = e as MouseEvent;
        s.laser.x = me.clientX;
        s.laser.y = me.clientY;
        setLaserPos({ x: me.clientX, y: me.clientY, visible: true });
        s.lastCatInteractionTime = Date.now();
      }
    };

    const handleScroll = () => {
      const s = simRef.current;
      s.lastUserActivityTime = Date.now();

      const sections = document.querySelectorAll('section[id]');
      let currentSec = s.lastScrollSection;
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.45 && rect.bottom >= 120) {
          currentSec = sec.id;
        }
      });

      if (currentSec !== s.lastScrollSection) {
        s.lastScrollSection = currentSec;
        if (Date.now() > s.moodLockUntil && !s.laser.active) {
          triggerMood('excited', `Exploring #${currentSec}! ✨`, 2600);
          if (s.action === 'sleeping') {
            s.action = 'walking';
            setAction('walking');
          }
        }
      }
    };

    const handleKey = (e: KeyboardEvent) => {
      markActive();
      if (e.key === 'Escape' && simRef.current.laser.active) {
        simRef.current.laser.active = false;
        setToyMode('none');
        setLaserPos((p) => ({ ...p, visible: false }));
        simRef.current.action = 'walking';
        setAction('walking');
      }
    };

    window.addEventListener('mousemove', markActive);
    window.addEventListener('mousedown', markActive);
    window.addEventListener('keydown', handleKey);
    window.addEventListener('scroll', handleScroll, { passive: true });

    const moodTimer = setInterval(() => {
      const s = simRef.current;
      const now = Date.now();
      const idleMs = now - s.lastUserActivityTime;
      const ignoredMs = now - s.lastCatInteractionTime;

      if (s.laser.active || now < s.moodLockUntil) return;

      // 1. Sleepy after 14s of complete inactivity
      if (idleMs > 14000) {
        if (s.mood !== 'sleepy') {
          triggerMood('sleepy', 'Zzz... sleepy kitty 💤');
          s.action = 'sleeping';
          setAction('sleeping');
          s.targetX = 36;
          s.targetY = window.innerHeight - 135;
        }
        return;
      }

      // 2. Angry after > 30s without interaction while user browses
      if (ignoredMs > 30000) {
        if (s.mood !== 'angry') {
          triggerMood('angry', 'Hey! Notice me! 💢', 4500);
          s.action = 'posing';
          setAction('posing');
          s.actionTimer = 200;
          s.targetX = s.x;
          s.targetY = s.y;
          playCatSound('hiss');
        }
        return;
      }

      // 3. Ignored (turns back!) after > 16s without petting/laser while user browses
      if (ignoredMs > 16000) {
        if (s.mood !== 'ignored') {
          triggerMood('ignored', 'Hmph... ignoring me? 😒', 4000);
          s.action = 'posing';
          setAction('posing');
          s.actionTimer = 200;
          s.targetX = s.x;
          s.targetY = s.y;
        }
      }
    }, 1500);

    return () => {
      window.removeEventListener('mousemove', markActive);
      window.removeEventListener('mousedown', markActive);
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('scroll', handleScroll);
      clearInterval(moodTimer);
    };
  }, [visible]);

  // Main 60fps Desktop Companion & Laser Chase Loop
  useEffect(() => {
    if (!visible) return;

    let animId: number;

    const pickNextDesktopBehavior = () => {
      const s = simRef.current;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const roll = Math.random();

      if (roll < 0.34) {
        const candidates = Array.from(document.querySelectorAll('button, a.shadow-coder')).filter((el) => {
          const r = el.getBoundingClientRect();
          return r.top > 90 && r.bottom < vh - 110 && r.left > 40 && r.right < vw - 40 && r.width > 36;
        });

        if (candidates.length > 0) {
          const picked = candidates[Math.floor(Math.random() * candidates.length)];
          const r = picked.getBoundingClientRect();
          s.action = 'sitting_button';
          setAction('sitting_button');
          s.targetX = r.left + r.width / 2 - 36;
          s.targetY = r.top - 58;
          s.actionTimer = 250;
          setStatusNote('Perched on a button! 🐾');
          return;
        }
      }

      if (roll < 0.54) {
        s.action = 'hiding';
        setAction('hiding');
        const hideLeft = Math.random() > 0.5;
        s.targetX = hideLeft ? -16 : vw - 52;
        s.targetY = Math.max(120, Math.min(vh - 150, vh * (0.3 + Math.random() * 0.45)));
        s.actionTimer = 210;
        setStatusNote('Peeking behind page 👀');
        return;
      }

      if (roll < 0.70) {
        s.action = 'sleeping';
        setAction('sleeping');
        s.targetX = Math.random() > 0.5 ? 36 : vw - 115;
        s.targetY = vh - 135;
        s.actionTimer = 250;
        triggerMood('sleepy', 'Catnap in corner 💤');
        return;
      }

      s.action = 'walking';
      setAction('walking');
      s.targetX = 64 + Math.random() * Math.max(120, vw - 180);
      s.targetY = 110 + Math.random() * Math.max(140, vh - 240);
      s.actionTimer = 200;
      if (s.mood === 'sleepy') triggerMood('happy', 'Wide awake! 💖');
      else setStatusNote('Exploring desktop 🐾');
    };

    const tick = () => {
      const s = simRef.current;
      let catTargetX = s.targetX;
      let catTargetY = s.targetY;
      let speed = 2.0;

      if (s.laser.active && s.laser.x > 0) {
        catTargetX = s.laser.x - 36;
        catTargetY = s.laser.y - 32;
        speed = 6.4;
        s.action = 'chasing';
        if (Math.hypot(catTargetX - s.x, catTargetY - s.y) < 16 && Date.now() > s.moodLockUntil) {
          triggerMood('happy', 'Caught the red dot! 💖', 1400);
          playCatSound('pounce');
          spawnParticle(s.laser.x, s.laser.y - 12, '✨');
        }
      }

      const dx = catTargetX - s.x;
      const dy = catTargetY - s.y;
      const distToTarget = Math.hypot(dx, dy);

      let isMoving = false;
      if (distToTarget > 6) {
        isMoving = true;
        const step = Math.min(speed, distToTarget);
        s.x += (dx / distToTarget) * step;
        s.y += (dy / distToTarget) * step;
        if (Math.abs(dx) > 1.5) s.facingRight = dx >= 0;
        s.frameTick += speed > 4 ? 0.28 : 0.16;
      } else if (s.action === 'walking') {
        s.actionTimer -= 2;
      }

      if (!s.laser.active) {
        s.actionTimer -= 1;
        if (s.actionTimer <= 0 && (Date.now() > s.moodLockUntil || s.action === 'posing')) {
          pickNextDesktopBehavior();
        }
      }

      s.poseTick += 0.08;

      // Dedicated sprite + micro-motion mapping per behavior & 5 moods
      let spriteSrc = './neko_run/cat_sit.png';
      let bobY = 0;

      if (isMoving) {
        const frameNum = (Math.floor(s.frameTick) % 6) + 1;
        spriteSrc = `./neko_run/cat_run_0${frameNum}.png`;
        if (s.laser.active) {
          bobY = -Math.abs(Math.sin(s.frameTick * 0.6)) * 3;
        }
      } else if (s.action === 'sleeping' || s.mood === 'sleepy') {
        // Gentle breathing & occasional stretch between sleepy and stretch sprites
        spriteSrc = Math.floor(s.poseTick / 16) % 4 === 3 ? './neko_run/cat_stretch.png' : './neko_run/cat_sleepy.png';
        bobY = Math.sin(s.poseTick * 0.6) * 1.5;
      } else if (s.mood === 'ignored') {
        spriteSrc = './neko_run/cat_ignored.png';
      } else if (s.mood === 'angry') {
        spriteSrc = './neko_run/cat_angry.png';
        bobY = Math.sin(s.poseTick * 4.5) * 2;
      } else if (s.mood === 'excited') {
        spriteSrc = Math.floor(s.poseTick * 1.1) % 3 === 0 ? './neko_run/cat_jump.png' : './neko_run/cat_excited.png';
        bobY = -Math.abs(Math.sin(s.poseTick * 1.6)) * 5;
      } else if (s.mood === 'happy') {
        spriteSrc = './neko_run/cat_happy.png';
        bobY = -Math.abs(Math.sin(s.poseTick * 0.9)) * 2.5;
      } else if (s.action === 'sitting_button' || s.action === 'hiding') {
        spriteSrc = './neko_run/cat_sit.png';
      } else {
        spriteSrc = './neko_run/cat_alert.png';
      }

      setRenderState({
        x: s.x,
        y: s.y,
        facingRight: s.facingRight,
        spriteSrc,
        isHiding: s.action === 'hiding' && !isMoving,
        bobY,
      });

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [visible]);

  const meta = MOOD_META[mood];

  return (
    <>
      {/* 1. Laser Pointer & Mood Particles Layer */}
      {visible && (
        <div className="pointer-events-none fixed inset-0 z-[64] overflow-hidden" aria-hidden="true">
          {toyMode === 'laser' && laserPos.visible && (
            <div
              style={{
                position: 'fixed',
                left: laserPos.x,
                top: laserPos.y,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <div className="w-6 h-6 rounded-full bg-red-500/35 flex items-center justify-center animate-ping absolute inset-0" />
              <div className="w-3.5 h-3.5 rounded-full bg-red-600 border-2 border-white shadow-[0_0_12px_#ef4444]" />
            </div>
          )}

          {particles.map((pt) => (
            <div
              key={pt.id}
              style={{ left: pt.x, top: pt.y, color: pt.color }}
              className="fixed text-lg font-bold animate-bounce pointer-events-none"
            >
              {pt.text}
            </div>
          ))}
        </div>
      )}

      {/* 2. Roaming Blue-Eyed Black Cat Companion */}
      {visible && (
        <div
          onClick={handlePetCat}
          style={{
            position: 'fixed',
            left: renderState.x,
            top: renderState.y + renderState.bobY,
            opacity: renderState.isHiding ? 0.78 : 1,
          }}
          className="z-[65] cursor-pointer select-none group"
          title="Click to pet Kitty!"
        >
          {/* Floating Mood Badge */}
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap pointer-events-none">
            <div
              className={`px-2 py-0.5 rounded-full border text-[10px] font-mono font-black shadow-sm flex items-center gap-1 ${meta.badgeClass}`}
            >
              <span>{meta.emoji}</span>
              <span>{mood === 'sleepy' ? 'Zzz...' : meta.label}</span>
            </div>
          </div>

          {/* Mood Overlays */}
          {mood === 'angry' && (
            <div className="absolute -top-3 -right-1 text-sm font-black animate-bounce pointer-events-none">
              💢
            </div>
          )}
          {mood === 'excited' && (
            <div className="absolute -top-3 -right-1 text-xs font-black animate-pulse pointer-events-none">
              ✨
            </div>
          )}

          {/* Cat Sprite (wider crisp frame matching extracted aspect) */}
          <div
            style={{
              transform: `scaleX(${renderState.facingRight ? 1 : -1})`,
            }}
            className="w-[74px] h-[68px] flex items-end justify-center drop-shadow-md transition-transform duration-75"
          >
            <img
              src={renderState.spriteSrc}
              alt={`Neko Cat (${mood})`}
              className="w-full h-full object-contain"
              draggable={false}
            />
          </div>
        </div>
      )}

      {/* 3. Cat Playground Bar with Peeking Blue-Eyed Cat Sitting on Top */}
      <div className="fixed bottom-6 left-4 sm:left-6 z-[70] font-mono">
        <div className="relative inline-block">
          {/* Second Uploaded Peeking Image perched cleanly on top edge of the Cat Playground bar */}
          <img
            src="./neko_run/cat_peek_bar.png"
            alt="Peeking Blue-Eyed Black Cat"
            onClick={() => (dockOpen ? closePlayground() : summonCatFromPlayground())}
            className="w-[82px] h-auto object-contain cursor-pointer select-none pointer-events-auto relative z-10 ml-3 -mb-[7px] drop-shadow-sm hover:-translate-y-0.5 transition-transform"
            draggable={false}
          />

          {!dockOpen ? (
            <button
              type="button"
              onClick={summonCatFromPlayground}
              className="flex items-center gap-2 bg-white hover:bg-sage-100 border-2 border-forest-900 px-3.5 py-2 rounded-full shadow-coder-lg text-xs font-black text-forest-900 transition"
            >
              <span>🐾 Cat Playground</span>
            </button>
          ) : (
            <div className="bg-white border-2 border-forest-900 rounded-2xl p-3 shadow-coder-lg w-[296px] sm:w-[320px]">
              {/* Bar Header */}
              <div className="flex items-center justify-between border-b border-forest-900/15 pb-2 mb-2.5 gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="text-sm shrink-0">🐾</span>
                  <span className="text-xs font-black text-forest-900 whitespace-nowrap">Cat Playground</span>
                  {visible && (
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full border whitespace-nowrap ${meta.badgeClass}`}>
                      {meta.emoji} {meta.label}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setMuted(!muted)}
                    className="p-1 hover:bg-sage-100 rounded text-forest-900"
                    title={muted ? 'Unmute Cat' : 'Mute Cat'}
                  >
                    {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const next = !visible;
                      if (next) summonCatFromPlayground();
                      else {
                        setVisible(false);
                        setToyMode('none');
                        simRef.current.laser.active = false;
                        setLaserPos((p) => ({ ...p, visible: false }));
                      }
                    }}
                    className="p-1 hover:bg-sage-100 rounded text-forest-900"
                    title={visible ? 'Send Cat Back' : 'Bring Cat Out'}
                  >
                    {visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={closePlayground}
                    className="p-1 hover:bg-sage-100 rounded text-forest-900"
                    title="Close Cat Playground"
                  >
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Status Note Row (Catches count removed) */}
              <div className="flex items-center text-[10px] font-bold text-forest-900/75 mb-2.5 bg-sage-100 px-2.5 py-1.5 rounded-lg border border-forest-900/15">
                <span className="truncate">{statusNote}</span>
              </div>

              {/* Action Controls: Laser Dot + Pet Cat (Throw Ball & Butterfly removed) */}
              <div className="grid grid-cols-2 gap-2 mb-2.5">
                <button
                  type="button"
                  onClick={toggleLaserMode}
                  className={`py-1.5 px-2.5 rounded-xl border border-forest-900 text-[11px] font-bold transition shadow-[2px_2px_0px_#1A2421] active:translate-y-0.5 ${
                    toyMode === 'laser'
                      ? 'bg-red-600 text-white'
                      : 'bg-sage-100 hover:bg-sienna-600 hover:text-white text-forest-900'
                  }`}
                >
                  {toyMode === 'laser' ? '⏹ Stop Laser' : '🔴 Laser Dot'}
                </button>
                <button
                  type="button"
                  onClick={handlePetCat}
                  className="py-1.5 px-2.5 rounded-xl border border-forest-900 bg-rose-100 hover:bg-rose-500 hover:text-white text-rose-900 text-[11px] font-bold transition shadow-[2px_2px_0px_#1A2421] active:translate-y-0.5"
                >
                  💖 Pet Cat
                </button>
              </div>

              {/* Interactive Moods Showcase Row (Sleepy, Ignored, Happy, Angry, Excited) */}
              <div className="flex flex-wrap gap-1 pt-2 border-t border-forest-900/15">
                {MOOD_LIST.map((m) => {
                  const mm = MOOD_META[m];
                  const activeMood = visible && mood === m;
                  return (
                    <button
                      key={m}
                      type="button"
                      onClick={() => applyMoodShowcase(m)}
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full border transition ${
                        activeMood
                          ? `${mm.badgeClass} ring-2 ring-forest-900/30`
                          : 'bg-sage-100 text-forest-900/75 border-forest-900/20 hover:bg-white'
                      }`}
                    >
                      {mm.emoji} {mm.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
