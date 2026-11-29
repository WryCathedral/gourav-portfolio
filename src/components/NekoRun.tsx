'use client';

import React, { useRef, useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Sparkles, Trophy, Zap, ArrowUp, ArrowDown, Award, Check, X, Heart } from 'lucide-react';

interface LeaderboardEntry {
  name: string;
  score: number;
  date: string;
}

export default function NekoRun() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'paused' | 'gameover'>('idle');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [distanceMeters, setDistanceMeters] = useState(0);
  const [fishCount, setFishCount] = useState(0);
  const [starCount, setStarCount] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [combo, setCombo] = useState(1);
  const [isCat, setIsCat] = useState(false);
  const [muted, setMuted] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);

  // Leaderboard state
  const [playerName, setPlayerName] = useState('');
  const [hasSavedScore, setHasSavedScore] = useState(false);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([
    { name: 'Gourav (DevOps)', score: 850, date: 'Today' },
    { name: 'Neko Mascot 🐾', score: 520, date: 'Today' },
    { name: 'Meadow Runner', score: 310, date: 'Yesterday' }
  ]);

  // Web Audio Synthesizer
  const audioCtxRef = useRef<AudioContext | null>(null);
  const mutedRef = useRef(false);
  useEffect(() => { mutedRef.current = muted; }, [muted]);

  const getAudioContext = () => {
    if (!audioCtxRef.current && typeof window !== 'undefined') {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) audioCtxRef.current = new AudioContextClass();
    }
    return audioCtxRef.current;
  };

  const playSound = (type: 'jump' | 'collect' | 'transform' | 'hit' | 'gameover' | 'heal') => {
    if (mutedRef.current) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      if (ctx.state === 'suspended') ctx.resume();

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'jump') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(340, now);
        osc.frequency.exponentialRampToValueAtTime(720, now + 0.14);
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.14);
        osc.start(now);
        osc.stop(now + 0.15);
      } else if (type === 'collect') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(587, now);
        osc.frequency.setValueAtTime(880, now + 0.06);
        osc.frequency.setValueAtTime(1174, now + 0.12);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.22);
        osc.start(now);
        osc.stop(now + 0.23);
      } else if (type === 'heal') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523, now);
        osc.frequency.setValueAtTime(659, now + 0.08);
        osc.frequency.setValueAtTime(784, now + 0.16);
        osc.frequency.setValueAtTime(1046, now + 0.24);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
        osc.start(now);
        osc.stop(now + 0.36);
      } else if (type === 'transform') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.1);
        osc.frequency.exponentialRampToValueAtTime(660, now + 0.2);
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.22);
        osc.start(now);
        osc.stop(now + 0.23);
      } else if (type === 'hit') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(90, now + 0.18);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.21);
      } else if (type === 'gameover') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.exponentialRampToValueAtTime(120, now + 0.35);
        gain.gain.setValueAtTime(0.22, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
        osc.start(now);
        osc.stop(now + 0.42);
      }
    } catch (e) {}
  };

  // Sprite cache
  const assetsRef = useRef<{
    humanRun: HTMLImageElement[];
    humanJump: HTMLImageElement | null;
    catRun: HTMLImageElement[];
    catJump: HTMLImageElement | null;
    catDuck: HTMLImageElement | null;
    swirl: HTMLImageElement | null;
    obstacles: Record<string, HTMLImageElement>;
    collectibles: Record<string, HTMLImageElement>;
    props: Record<string, HTMLImageElement>;
    groundSeamless: HTMLImageElement | null;
  }>({
    humanRun: [],
    humanJump: null,
    catRun: [],
    catJump: null,
    catDuck: null,
    swirl: null,
    obstacles: {},
    collectibles: {},
    props: {},
    groundSeamless: null,
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedHigh = localStorage.getItem('neko_run_high_score');
      if (savedHigh) setHighScore(parseInt(savedHigh, 10));

      const savedLB = localStorage.getItem('neko_run_leaderboard_data');
      if (savedLB) {
        try {
          setLeaderboard(JSON.parse(savedLB));
        } catch (e) {}
      }

      const loadImg = (src: string) => {
        const img = new Image();
        img.src = src;
        return img;
      };

      const hFrames = [];
      for (let i = 1; i <= 5; i++) hFrames.push(loadImg(`./neko_run/human_run_0${i}.png`));

      const cFrames = [];
      for (let i = 1; i <= 6; i++) cFrames.push(loadImg(`./neko_run/cat_run_0${i}.png`));

      assetsRef.current = {
        humanRun: hFrames,
        humanJump: loadImg('./neko_run/human_jump.png'),
        catRun: cFrames,
        catJump: loadImg('./neko_run/cat_jump.png'),
        catDuck: loadImg('./neko_run/cat_duck.png'),
        swirl: loadImg('./neko_run/transform_swirl.png'),
        obstacles: {
          crate: loadImg('./neko_run/obstacle_crate.png'),
          stone: loadImg('./neko_run/obstacle_stone.png'),
          barrier: loadImg('./neko_run/obstacle_barrier.png'),
          fence: loadImg('./neko_run/obstacle_fence.png'),
          spikes: loadImg('./neko_run/obstacle_spikes.png'),
          bush: loadImg('./neko_run/obstacle_bush.png'),
          rock: loadImg('./neko_run/obstacle_rock.png'),
          bird: loadImg('./neko_run/obstacle_bird.png'),
        },
        collectibles: {
          fish: loadImg('./neko_run/collectible_fish.png'),
          star: loadImg('./neko_run/collectible_star.png'),
          paw: loadImg('./neko_run/collectible_paw.png'),
        },
        props: {
          tree: loadImg('./neko_run/prop_tree.png'),
          bush: loadImg('./neko_run/prop_bush.png'),
          fence: loadImg('./neko_run/prop_fence.png'),
        },
        groundSeamless: loadImg('./neko_run/ground_tile_seamless.png'),
      };
    }
  }, []);

  // Game Constants (960 x 540 Widescreen)
  const W = 960;
  const H = 540;
  const groundY = 445;

  const gameRef = useRef({
    player: {
      x: 120,
      y: groundY - 102,
      drawW: 84,
      drawH: 100,
      hitW: 42,
      hitH: 86,
      vy: 0,
      grounded: true,
      coyoteTimer: 0,
      jumpBufferTimer: 0,
      isCat: false,
      animTick: 0,
      transformTimer: 0,
      invulnTimer: 0,
      jumpsUsed: 0,
    },
    gravity: 0.72,
    jumpPower: -14.8,
    speed: 4.5, // Comfortable starting speed
    platforms: [] as any[], // Safe landable blocks & floating ledges!
    hazards: [] as any[],   // True hazards (spikes, roadblocks, flying birds)
    collectibles: [] as any[],
    sceneryProps: [
      { x: 180, type: 'tree', w: 76, h: 72 },
      { x: 460, type: 'bush', w: 80, h: 36 },
      { x: 760, type: 'fence', w: 84, h: 38 },
      { x: 1020, type: 'tree', w: 76, h: 72 },
    ] as any[],
    clouds: [
      { x: 120, y: 65, scale: 1.1, speed: 0.25 },
      { x: 440, y: 105, scale: 0.85, speed: 0.2 },
      { x: 760, y: 55, scale: 1.25, speed: 0.3 },
    ],
    particles: [] as any[],
    floatingTexts: [] as any[],
    bgScroll: 0,
    groundScroll: 0,
    distance: 0,
    score: 0,
    fishCaught: 0,
    starsCollected: 0,
    hearts: 3,
    combo: 1,
    nextChunkX: 980,
    chunkCount: 0,
    dustTimer: 0,
  });

  const performJump = () => {
    const p = gameRef.current.player;
    const maxJumps = p.isCat ? 1 : 2;
    const canFirstJump = p.grounded || p.coyoteTimer > 0;

    if (canFirstJump || p.jumpsUsed < maxJumps) {
      p.vy = canFirstJump ? gameRef.current.jumpPower : gameRef.current.jumpPower * 0.88;
      p.grounded = false;
      p.coyoteTimer = 0;
      p.jumpBufferTimer = 0;
      p.jumpsUsed = canFirstJump ? 1 : p.jumpsUsed + 1;
      playSound('jump');

      // Dust puff
      for (let i = 0; i < 6; i++) {
        gameRef.current.particles.push({
          x: p.x + p.drawW / 2 + (Math.random() - 0.5) * 24,
          y: p.y + p.drawH - 2,
          vx: (Math.random() - 0.5) * 3 - 1,
          vy: -Math.random() * 2.5,
          size: Math.random() * 5 + 3,
          color: '#FFFFFF',
          life: 16,
          maxLife: 16,
        });
      }
    } else {
      // Buffer jump input so landing right after pressing space jumps immediately!
      p.jumpBufferTimer = 10;
    }
  };

  // Form Switch Function (supports both pickup & manual switch)
  const setForm = (targetCat: boolean, source: 'pickup' | 'manual', labelOverride?: string) => {
    const p = gameRef.current.player;
    const changed = p.isCat !== targetCat;
    p.isCat = targetCat;
    setIsCat(p.isCat);

    if (changed) {
      p.transformTimer = 24;
      // Grant short grace shield on transformation so switching never causes cheap deaths!
      p.invulnTimer = Math.max(p.invulnTimer, 35);
      playSound('transform');

      for (let i = 0; i < 20; i++) {
        gameRef.current.particles.push({
          x: p.x + p.drawW / 2,
          y: p.y + p.drawH / 2,
          vx: (Math.random() - 0.5) * 7,
          vy: (Math.random() - 0.5) * 7,
          size: Math.random() * 6 + 3,
          color: p.isCat ? '#38BDF8' : '#F59E0B',
          life: 22,
          maxLife: 22,
        });
      }
    }

    const oldBottom = p.y + p.drawH;
    if (p.isCat) {
      p.drawW = 76;
      p.drawH = 64;
      p.hitW = 48;
      p.hitH = 44; // Low duck height! Glides right underneath birds
      p.y = oldBottom - p.drawH;
      if (source === 'pickup' && changed) {
        gameRef.current.floatingTexts.push({
          x: p.x + 10,
          y: p.y - 12,
          text: labelOverride || '✨ CAT FORM! (Glides Low)',
          color: '#0284C7',
          life: 48,
        });
      }
    } else {
      p.drawW = 84;
      p.drawH = 100;
      p.hitW = 42;
      p.hitH = 86;
      p.y = oldBottom - p.drawH;
      if (source === 'pickup' && changed) {
        gameRef.current.floatingTexts.push({
          x: p.x + 10,
          y: p.y - 12,
          text: labelOverride || '✨ HUMAN FORM! (2x Jump)',
          color: '#B45309',
          life: 48,
        });
      }
    }
  };

  // Choreographed Chunk Spawner: creates fun, fair, engaging indie obstacle + block + collectible flows!
  const spawnNextChunk = (g: typeof gameRef.current) => {
    g.chunkCount += 1;
    const c = g.chunkCount;
    const baseX = W + 60;
    let chunkWidth = 520;

    // Curated indie patterns (No coins; Fish switches form, Stars = +250 huge points, Paws = Heal!)
    const patternType = c === 1 ? 0 : Math.floor(Math.random() * 6);

    if (patternType === 0) {
      // PATTERN 0: Safe Crate Step + Big Star Arc (Onboarding & Flow)
      g.platforms.push({
        x: baseX + 60,
        y: groundY - 58,
        w: 72,
        h: 58,
        style: 'crate',
        hint: c === 1 ? 'LAND OR JUMP!' : undefined,
      });
      g.collectibles.push(
        { x: baseX + 75, y: groundY - 125, size: 42, type: 'star', points: 250, bobPhase: 0 },
        { x: baseX + 195, y: groundY - 155, size: 44, type: 'star', points: 250, bobPhase: 1.2 },
        { x: baseX + 295, y: groundY - 50, size: 42, type: 'fish', points: 80, bobPhase: 2.2, hint: c === 1 ? 'FISH = SWITCH!' : undefined }
      );
      chunkWidth = 480;
    } else if (patternType === 1) {
      // PATTERN 1: "The Bird Tunnel" — Fish transforms Human <-> Cat cleanly ahead of Bird + Star reward!
      g.collectibles.push({
        x: baseX + 20,
        y: groundY - 46,
        size: 44,
        type: 'fish',
        points: 80,
        bobPhase: 0,
        hint: 'FISH -> SWITCH!',
      });
      g.hazards.push({
        x: baseX + 225,
        y: groundY - 102,
        w: 62,
        h: 48,
        type: 'bird',
        bobOffset: 0,
        hint: 'DUCK AS CAT!',
      });
      g.collectibles.push(
        { x: baseX + 240, y: groundY - 42, size: 42, type: 'star', points: 250, bobPhase: 1 },
        { x: baseX + 355, y: groundY - 46, size: 42, type: 'fish', points: 80, bobPhase: 2 }
      );
      chunkWidth = 530;
    } else if (patternType === 2) {
      // PATTERN 2: "Sky Grass Platforms" — Elevated blocks with big Stars & Paw heal above Spikes!
      g.platforms.push({
        x: baseX + 40,
        y: groundY - 95,
        w: 150,
        h: 30,
        style: 'grass_ledge',
      });
      g.platforms.push({
        x: baseX + 260,
        y: groundY - 145,
        w: 160,
        h: 30,
        style: 'grass_ledge',
      });
      g.collectibles.push(
        { x: baseX + 95, y: groundY - 150, size: 42, type: 'star', points: 250, bobPhase: 0.4 },
        { x: baseX + 315, y: groundY - 202, size: 44, type: g.hearts < 3 ? 'paw' : 'star', points: g.hearts < 3 ? 75 : 250, bobPhase: 1.5 }
      );
      g.hazards.push({
        x: baseX + 310,
        y: groundY - 46,
        w: 54,
        h: 46,
        type: 'spikes',
      });
      chunkWidth = 580;
    } else if (patternType === 3) {
      // PATTERN 3: "Stone Steps & Barrier Hop"
      g.platforms.push({
        x: baseX + 40,
        y: groundY - 62,
        w: 66,
        h: 62,
        style: 'stone',
      });
      g.collectibles.push({
        x: baseX + 55,
        y: groundY - 122,
        size: 44,
        type: 'star',
        points: 250,
        bobPhase: 0.5,
      });
      g.hazards.push({
        x: baseX + 255,
        y: groundY - 54,
        w: 64,
        h: 54,
        type: 'barrier',
      });
      g.collectibles.push({
        x: baseX + 270,
        y: groundY - 135,
        size: 42,
        type: 'star',
        points: 250,
        bobPhase: 1.8,
      });
      chunkWidth = 520;
    } else if (patternType === 4) {
      // PATTERN 4: "Meadow Hurdles (Fence, Bush & Rock)" — All game sheet obstacles featured!
      const meadowHurdles = ['fence', 'rock', 'bush'] as const;
      const picked = meadowHurdles[c % meadowHurdles.length];
      const sz = picked === 'rock' ? { w: 66, h: 52 } : picked === 'bush' ? { w: 54, h: 54 } : { w: 66, h: 54 };
      g.hazards.push({
        x: baseX + 160,
        y: groundY - sz.h,
        w: sz.w,
        h: sz.h,
        type: picked,
      });
      g.collectibles.push(
        { x: baseX + 40, y: groundY - 50, size: 42, type: 'paw', points: 75, bobPhase: 0, hint: g.hearts < 3 ? '+1 HEART!' : undefined },
        { x: baseX + 170, y: groundY - 135, size: 44, type: 'star', points: 250, bobPhase: 1.0 }
      );
      chunkWidth = 490;
    } else {
      // PATTERN 5: "Paw Rescue & Fish Double Play"
      g.platforms.push({
        x: baseX + 180,
        y: groundY - 60,
        w: 72,
        h: 60,
        style: 'crate',
      });
      g.collectibles.push(
        { x: baseX + 40, y: groundY - 48, size: 42, type: 'fish', points: 80, bobPhase: 0 },
        { x: baseX + 195, y: groundY - 125, size: 44, type: 'star', points: 250, bobPhase: 1.0 },
        { x: baseX + 340, y: groundY - 48, size: 42, type: 'paw', points: 75, bobPhase: 2.0 }
      );
      chunkWidth = 510;
    }

    return chunkWidth;
  };

  const resetGame = () => {
    gameRef.current = {
      player: {
        x: 120,
        y: groundY - 100,
        drawW: 84,
        drawH: 100,
        hitW: 42,
        hitH: 86,
        vy: 0,
        grounded: true,
        coyoteTimer: 0,
        jumpBufferTimer: 0,
        isCat: false,
        animTick: 0,
        transformTimer: 0,
        invulnTimer: 0,
        jumpsUsed: 0,
      },
      gravity: 0.72,
      jumpPower: -14.8,
      speed: 4.5,
      platforms: [],
      hazards: [],
      collectibles: [],
      sceneryProps: [
        { x: 180, type: 'tree', w: 76, h: 72 },
        { x: 460, type: 'bush', w: 80, h: 36 },
        { x: 760, type: 'fence', w: 84, h: 38 },
        { x: 1020, type: 'tree', w: 76, h: 72 },
      ],
      clouds: [
        { x: 120, y: 65, scale: 1.1, speed: 0.25 },
        { x: 440, y: 105, scale: 0.85, speed: 0.2 },
        { x: 760, y: 55, scale: 1.25, speed: 0.3 },
      ],
      particles: [],
      floatingTexts: [],
      bgScroll: 0,
      groundScroll: 0,
      distance: 0,
      score: 0,
      fishCaught: 0,
      starsCollected: 0,
      hearts: 3,
      combo: 1,
      nextChunkX: 600,
      chunkCount: 0,
      dustTimer: 0,
    };
    setIsCat(false);
    setScore(0);
    setDistanceMeters(0);
    setFishCount(0);
    setStarCount(0);
    setHearts(3);
    setCombo(1);
    setHasSavedScore(false);
    setShowLeaderboard(false);
    setGameState('playing');
  };

  // Keyboard Controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.activeElement && ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
        return;
      }
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        e.preventDefault();
        if (gameState === 'playing') performJump();
        else if (gameState === 'idle') resetGame();
      } else if (e.code === 'ArrowDown' || e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyS') {
        e.preventDefault();
        if (gameState === 'playing') {
          const p = gameRef.current.player;
          // If pressing down while high in air, fast drop + switch!
          if (!p.grounded && e.code === 'ArrowDown') {
            p.vy = Math.max(p.vy, 9);
          }
          setForm(!p.isCat, 'manual');
        }
      } else if (e.code === 'KeyP') {
        e.preventDefault();
        if (gameState === 'playing') setGameState('paused');
        else if (gameState === 'paused') setGameState('playing');
      }
    };

    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState]);

  const handleSaveScore = (e: React.FormEvent) => {
    e.preventDefault();
    if (!playerName.trim() || hasSavedScore) return;
    const newEntry: LeaderboardEntry = {
      name: playerName.trim(),
      score: score,
      date: 'Just now',
    };
    const updated = [...leaderboard, newEntry]
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);
    setLeaderboard(updated);
    setHasSavedScore(true);
    if (typeof window !== 'undefined') {
      localStorage.setItem('neko_run_leaderboard_data', JSON.stringify(updated));
    }
  };

  // Main Render & Update Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const isImgReady = (img?: HTMLImageElement | null): img is HTMLImageElement =>
      !!img && img.complete && img.naturalWidth > 0;

    const gameLoop = () => {
      const g = gameRef.current;
      const p = g.player;
      const assets = assetsRef.current;

      // 1. UPDATE
      if (gameState === 'playing') {
        g.distance += 1;
        if (g.distance % 15 === 0) {
          setDistanceMeters(Math.floor(g.distance / 15));
        }
        // Smooth friendly acceleration curve: 4.5 -> max 8.2!
        g.speed = 4.5 + Math.min(g.distance / 1400, 3.7);
        g.bgScroll = (g.bgScroll + g.speed * 0.25) % 960;
        g.groundScroll = (g.groundScroll + g.speed) % 110;

        // Track previous bottom for solid-top platform landing detection!
        const prevBottom = p.y + p.drawH;

        // Physics
        p.vy += g.gravity;
        p.y += p.vy;

        if (p.coyoteTimer > 0) p.coyoteTimer -= 1;
        if (p.jumpBufferTimer > 0) p.jumpBufferTimer -= 1;

        let landedOnSomething = false;

        // Check Safe Platform Blocks (Crate / Stone / Grass Ledges)
        const playerCenterX = p.x + p.drawW / 2;
        const playerFootLeft = playerCenterX - p.hitW * 0.45;
        const playerFootRight = playerCenterX + p.hitW * 0.45;

        for (let i = g.platforms.length - 1; i >= 0; i--) {
          const plat = g.platforms[i];
          plat.x -= g.speed;

          // One-way solid top collision: if falling & feet cross platform top surface!
          const horizOverlap = playerFootRight > plat.x + 4 && playerFootLeft < plat.x + plat.w - 4;
          if (horizOverlap && p.vy >= 0 && prevBottom <= plat.y + 14 && p.y + p.drawH >= plat.y) {
            p.y = plat.y - p.drawH;
            p.vy = 0;
            p.grounded = true;
            p.coyoteTimer = 6;
            p.jumpsUsed = 0;
            landedOnSomething = true;
          }

          if (plat.x + plat.w < -60) {
            g.platforms.splice(i, 1);
            g.score += 5;
            setScore(g.score);
          }
        }

        // Ground collision
        if (p.y + p.drawH >= groundY) {
          p.y = groundY - p.drawH;
          p.vy = 0;
          p.grounded = true;
          p.coyoteTimer = 6;
          p.jumpsUsed = 0;
          landedOnSomething = true;
        } else if (!landedOnSomething) {
          p.grounded = false;
        }

        // Trigger buffered jump right on landing!
        if (p.grounded && p.jumpBufferTimer > 0) {
          performJump();
        }

        // Smooth animation tick
        p.animTick += p.isCat ? 0.24 : 0.20;
        if (p.transformTimer > 0) p.transformTimer -= 1;
        if (p.invulnTimer > 0) p.invulnTimer -= 1;

        // Running dust trail
        g.dustTimer += 1;
        if (p.grounded && g.dustTimer % 9 === 0) {
          g.particles.push({
            x: p.x + 18,
            y: p.y + p.drawH - 2,
            vx: -g.speed * 0.4,
            vy: -Math.random() * 1.2,
            size: Math.random() * 4 + 2,
            color: 'rgba(255,255,255,0.75)',
            life: 14,
            maxLife: 14,
          });
        }

        // Parallax Clouds & Scenery
        g.clouds.forEach((c) => {
          c.x -= c.speed + g.speed * 0.05;
          if (c.x < -140) c.x = W + 100;
        });

        g.sceneryProps.forEach((pr) => {
          pr.x -= g.speed * 0.55;
          if (pr.x < -120) pr.x = W + Math.random() * 200 + 80;
        });

        // Choreographed Chunk Director!
        g.nextChunkX -= g.speed;
        if (g.nextChunkX <= W) {
          const width = spawnNextChunk(g);
          g.nextChunkX = W + width;
        }

        // Hazards Collision (super fair shrunk hitbox!)
        const playerHitLeft = playerCenterX - p.hitW / 2;
        const playerHitRight = playerCenterX + p.hitW / 2;
        const playerHitBottom = p.y + p.drawH;
        const playerHitTop = playerHitBottom - p.hitH;

        for (let i = g.hazards.length - 1; i >= 0; i--) {
          const haz = g.hazards[i];
          haz.x -= g.speed;
          const bobY = haz.type === 'bird' ? Math.sin(g.distance * 0.09 + (haz.bobOffset || 0)) * 4 : 0;
          const hazY = haz.y + bobY;

          // Forgiving 12px margin inside hazard bounds
          const padX = 12;
          const padY = 10;
          const hit =
            playerHitLeft < haz.x + haz.w - padX &&
            playerHitRight > haz.x + padX &&
            playerHitTop < hazY + haz.h - padY &&
            playerHitBottom > hazY + padY;

          if (hit && p.invulnTimer <= 0) {
            g.hearts -= 1;
            setHearts(g.hearts);
            g.combo = 1;
            setCombo(1);

            if (g.hearts <= 0) {
              playSound('gameover');
              setGameState('gameover');
              if (g.score > highScore) {
                setHighScore(g.score);
                localStorage.setItem('neko_run_high_score', g.score.toString());
              }
              break;
            } else {
              playSound('hit');
              p.invulnTimer = 85; // ~1.4s invulnerability frames
              g.floatingTexts.push({
                x: p.x + 15,
                y: p.y - 12,
                text: '💔 Ouch! -1 Heart',
                color: '#E11D48',
                life: 44,
              });
            }
          }

          if (haz.x < -80) {
            g.hazards.splice(i, 1);
            g.score += 15;
            setScore(g.score);
          }
        }

        // Update Collectibles & CONTEXT-AWARE FORM SWITCHING!
        for (let i = g.collectibles.length - 1; i >= 0; i--) {
          const col = g.collectibles[i];
          col.x -= g.speed;
          const floatY = col.y + Math.sin(g.distance * 0.08 + col.bobPhase) * 5;

          const dist = Math.hypot(
            playerCenterX - (col.x + col.size / 2),
            (playerHitTop + p.hitH / 2) - (floatY + col.size / 2)
          );

          if (dist < 46) {
            const gained = col.points * g.combo;
            g.score += gained;
            setScore(g.score);

            if (g.combo < 4) {
              g.combo += 1;
              setCombo(g.combo);
            }

            if (col.type === 'fish') {
              // Whenever fish is captured -> switch form!
              g.fishCaught += 1;
              setFishCount(g.fishCaught);
              const nextIsCat = !p.isCat;
              setForm(nextIsCat, 'pickup', nextIsCat ? '🐟 FISH -> CAT FORM!' : '🐟 FISH -> HUMAN FORM!');
              playSound('collect');
              g.floatingTexts.push({
                x: col.x,
                y: floatY - 10,
                text: `+${gained}${g.combo > 1 ? ` x${g.combo}` : ''}`,
                color: '#0284C7',
                life: 36,
              });
            } else if (col.type === 'star') {
              // Stars grant big bonus points!
              g.starsCollected += 1;
              setStarCount(g.starsCollected);
              playSound('collect');
              for (let k = 0; k < 10; k++) {
                g.particles.push({
                  x: col.x + col.size / 2,
                  y: floatY + col.size / 2,
                  vx: (Math.random() - 0.5) * 7,
                  vy: (Math.random() - 0.5) * 7,
                  size: 4.5,
                  color: '#FBBF24',
                  life: 20,
                  maxLife: 20,
                });
              }
              g.floatingTexts.push({
                x: col.x - 10,
                y: floatY - 14,
                text: `⭐ +${gained} STAR BONUS!`,
                color: '#D97706',
                life: 44,
              });
            } else if (col.type === 'paw') {
              if (g.hearts < 3) {
                g.hearts += 1;
                setHearts(g.hearts);
                playSound('heal');
                g.floatingTexts.push({
                  x: col.x,
                  y: floatY - 24,
                  text: `❤️ +1 HEART! (+${gained})`,
                  color: '#E11D48',
                  life: 48,
                });
              } else {
                playSound('collect');
                g.floatingTexts.push({
                  x: col.x,
                  y: floatY - 12,
                  text: `🐾 +${gained} PAW!`,
                  color: '#059669',
                  life: 36,
                });
              }
            }

            g.collectibles.splice(i, 1);
          } else if (col.x < -60) {
            g.collectibles.splice(i, 1);
          }
        }

        // Update Floating Texts
        for (let i = g.floatingTexts.length - 1; i >= 0; i--) {
          g.floatingTexts[i].y -= 0.9;
          g.floatingTexts[i].life -= 1;
          if (g.floatingTexts[i].life <= 0) g.floatingTexts.splice(i, 1);
        }

        // Update Particles
        for (let i = g.particles.length - 1; i >= 0; i--) {
          const pt = g.particles[i];
          pt.x += pt.vx;
          pt.y += pt.vy;
          pt.life -= 1;
          if (pt.life <= 0) g.particles.splice(i, 1);
        }
      }

      // 2. RENDER (960 x 540 Cohesive Indie World)
      ctx.clearRect(0, 0, W, H);

      // Sunny Sky Gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, groundY);
      skyGrad.addColorStop(0, '#5BB6EC');
      skyGrad.addColorStop(0.55, '#89D1F7');
      skyGrad.addColorStop(1, '#CDEBFD');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, W, groundY);

      // Sun Glow
      ctx.save();
      ctx.fillStyle = 'rgba(254, 240, 138, 0.35)';
      ctx.beginPath();
      ctx.arc(840, 85, 58, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath();
      ctx.arc(840, 85, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Clouds
      ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
      g.clouds.forEach((c) => {
        ctx.beginPath();
        ctx.arc(c.x, c.y, 20 * c.scale, 0, Math.PI * 2);
        ctx.arc(c.x + 22 * c.scale, c.y - 10 * c.scale, 26 * c.scale, 0, Math.PI * 2);
        ctx.arc(c.x + 48 * c.scale, c.y, 19 * c.scale, 0, Math.PI * 2);
        ctx.fill();
      });

      // Layer 1: Alpine Mountains
      const mScroll = (g.bgScroll * 0.45) % 960;
      ctx.fillStyle = '#8CC2DF';
      for (let rep = 0; rep < 2; rep++) {
        const ox = rep * 960 - mScroll;
        ctx.beginPath();
        ctx.moveTo(ox, groundY);
        ctx.lineTo(ox + 120, groundY - 125);
        ctx.lineTo(ox + 260, groundY - 60);
        ctx.lineTo(ox + 420, groundY - 155);
        ctx.lineTo(ox + 580, groundY - 75);
        ctx.lineTo(ox + 760, groundY - 140);
        ctx.lineTo(ox + 960, groundY);
        ctx.closePath();
        ctx.fill();
      }

      // Layer 2: Rolling Sage Hills
      const hScroll = (g.bgScroll * 0.75) % 960;
      ctx.fillStyle = '#8BB878';
      for (let rep = 0; rep < 2; rep++) {
        const ox = rep * 960 - hScroll;
        ctx.beginPath();
        ctx.moveTo(ox, groundY);
        ctx.quadraticCurveTo(ox + 160, groundY - 95, ox + 340, groundY - 40);
        ctx.quadraticCurveTo(ox + 520, groundY - 110, ox + 720, groundY - 45);
        ctx.quadraticCurveTo(ox + 850, groundY - 85, ox + 960, groundY);
        ctx.closePath();
        ctx.fill();
      }

      // Layer 3: Foreground Hedge Line
      const fScroll = (g.bgScroll * 1.1) % 960;
      ctx.fillStyle = '#6A9D54';
      for (let rep = 0; rep < 2; rep++) {
        const ox = rep * 960 - fScroll;
        ctx.beginPath();
        ctx.moveTo(ox, groundY);
        ctx.quadraticCurveTo(ox + 120, groundY - 45, ox + 240, groundY - 18);
        ctx.quadraticCurveTo(ox + 380, groundY - 55, ox + 520, groundY - 18);
        ctx.quadraticCurveTo(ox + 680, groundY - 50, ox + 820, groundY - 16);
        ctx.quadraticCurveTo(ox + 900, groundY - 40, ox + 960, groundY);
        ctx.closePath();
        ctx.fill();
      }

      // Meadow Props
      g.sceneryProps.forEach((pr) => {
        const img = assets.props[pr.type];
        if (isImgReady(img)) {
          ctx.drawImage(img, pr.x, groundY - pr.h + 4, pr.w, pr.h);
        }
      });

      // Soil Base & Grass Tiles
      ctx.fillStyle = '#8C5832';
      ctx.fillRect(0, groundY, W, H - groundY);

      if (isImgReady(assets.groundSeamless)) {
        const tileW = 110;
        const tileH = 56;
        for (let gx = -g.groundScroll; gx < W + tileW; gx += tileW) {
          ctx.drawImage(assets.groundSeamless, gx, groundY - 2, tileW + 1, tileH);
        }
        const earthGrad = ctx.createLinearGradient(0, groundY + 52, 0, H);
        earthGrad.addColorStop(0, '#AC6F3F');
        earthGrad.addColorStop(1, '#734526');
        ctx.fillStyle = earthGrad;
        ctx.fillRect(0, groundY + 52, W, H - (groundY + 52));
      } else {
        ctx.fillStyle = '#538D22';
        ctx.fillRect(0, groundY, W, 14);
        ctx.fillStyle = '#7F4F24';
        ctx.fillRect(0, groundY + 14, W, H - groundY);
      }

      // Render Safe Platform Blocks & Floating Grass Ledges
      g.platforms.forEach((plat) => {
        if (plat.style === 'grass_ledge') {
          // Cute indie floating grass island platform
          ctx.save();
          ctx.fillStyle = '#7C4D2B';
          ctx.strokeStyle = '#1A2421';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.roundRect(plat.x, plat.y, plat.w, plat.h, 8);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#65A30D';
          ctx.beginPath();
          ctx.roundRect(plat.x, plat.y, plat.w, 12, [8, 8, 2, 2]);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        } else {
          // Safe Jumpable Crate / Stone Block
          const sprite = assets.obstacles[plat.style];
          ctx.fillStyle = 'rgba(0,0,0,0.16)';
          ctx.beginPath();
          ctx.ellipse(plat.x + plat.w / 2, groundY + 2, plat.w * 0.45, 5, 0, 0, Math.PI * 2);
          ctx.fill();

          if (isImgReady(sprite)) {
            ctx.drawImage(sprite, plat.x, plat.y, plat.w, plat.h);
          }
          // Friendly soft upward arrow indicator
          if (plat.hint) {
            ctx.save();
            ctx.font = '900 11px monospace';
            ctx.fillStyle = '#1A2421';
            ctx.fillText(plat.hint, plat.x - 10, plat.y - 8);
            ctx.restore();
          }
        }
      });

      // Render True Hazards
      g.hazards.forEach((haz) => {
        const sprite = assets.obstacles[haz.type];
        const bobY = haz.type === 'bird' ? Math.sin(g.distance * 0.09 + (haz.bobOffset || 0)) * 4 : 0;

        ctx.fillStyle = 'rgba(0,0,0,0.18)';
        ctx.beginPath();
        ctx.ellipse(haz.x + haz.w / 2, groundY + 2, haz.w * 0.4, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        if (isImgReady(sprite)) {
          ctx.drawImage(sprite, haz.x, haz.y + bobY, haz.w, haz.h);
        }

        if (haz.hint) {
          ctx.save();
          ctx.font = '900 11px monospace';
          ctx.fillStyle = '#E11D48';
          ctx.fillText(haz.hint, haz.x - 6, haz.y + bobY - 8);
          ctx.restore();
        }
      });

      // Render Collectibles
      g.collectibles.forEach((col) => {
        const sprite = assets.collectibles[col.type];
        const floatY = col.y + Math.sin(g.distance * 0.08 + col.bobPhase) * 5;
        ctx.save();
        ctx.fillStyle =
          col.type === 'fish'
            ? 'rgba(56, 189, 248, 0.28)'
            : col.type === 'paw'
            ? 'rgba(244, 63, 94, 0.24)'
            : 'rgba(250, 204, 21, 0.30)';
        ctx.beginPath();
        ctx.arc(col.x + col.size / 2, floatY + col.size / 2, col.size * 0.65, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (isImgReady(sprite)) {
          ctx.drawImage(sprite, col.x, floatY, col.size, col.size);
        }

        if (col.hint) {
          ctx.save();
          ctx.font = '900 11px monospace';
          ctx.fillStyle = '#0369A1';
          ctx.fillText(col.hint, col.x - 20, floatY - 10);
          ctx.restore();
        }
      });

      // Render Particles
      g.particles.forEach((pt) => {
        ctx.fillStyle = pt.color;
        ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1.0;
      });

      // Dynamic Ground Shadow under Neko
      const heightAboveGround = Math.max(0, groundY - (p.y + p.drawH));
      const shadowScale = Math.max(0.35, 1 - heightAboveGround / 220);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
      ctx.beginPath();
      ctx.ellipse(p.x + p.drawW / 2, groundY + 2, (p.drawW * 0.38) * shadowScale, 6 * shadowScale, 0, 0, Math.PI * 2);
      ctx.fill();

      // Render Player
      const shouldDrawPlayer = p.invulnTimer <= 0 || Math.floor(p.invulnTimer / 5) % 2 === 0;
      if (shouldDrawPlayer) {
        if (p.isCat) {
          const birdNearby = g.hazards.some(
            (h) => h.type === 'bird' && h.x > p.x - 40 && h.x < p.x + 120
          );
          if (!p.grounded && isImgReady(assets.catJump)) {
            ctx.drawImage(assets.catJump, p.x, p.y, p.drawW, p.drawH);
          } else if (birdNearby && isImgReady(assets.catDuck)) {
            ctx.drawImage(assets.catDuck, p.x, p.y, p.drawW, p.drawH);
          } else if (assets.catRun.length > 0) {
            const idx = Math.floor(p.animTick) % assets.catRun.length;
            if (isImgReady(assets.catRun[idx])) {
              ctx.drawImage(assets.catRun[idx], p.x, p.y, p.drawW, p.drawH);
            }
          }
        } else {
          if (!p.grounded && isImgReady(assets.humanJump)) {
            ctx.drawImage(assets.humanJump, p.x, p.y, p.drawW, p.drawH);
          } else if (assets.humanRun.length > 0) {
            const idx = Math.floor(p.animTick) % assets.humanRun.length;
            if (isImgReady(assets.humanRun[idx])) {
              ctx.drawImage(assets.humanRun[idx], p.x, p.y, p.drawW, p.drawH);
            }
          }
        }
      }

      // Render Transformation Swirl Ring
      if (p.transformTimer > 0 && isImgReady(assets.swirl)) {
        ctx.save();
        ctx.translate(p.x + p.drawW / 2, p.y + p.drawH / 2);
        ctx.rotate((p.transformTimer * 24 * Math.PI) / 180);
        ctx.globalAlpha = p.transformTimer / 24;
        ctx.drawImage(assets.swirl, -46, -46, 92, 92);
        ctx.restore();
        ctx.globalAlpha = 1.0;
      }

      // Render Indie Pop-up Texts
      g.floatingTexts.forEach((ft) => {
        ctx.save();
        ctx.font = '900 15px ui-monospace, SFMono-Regular, monospace';
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#FFFFFF';
        ctx.strokeText(ft.text, ft.x, ft.y);
        ctx.fillStyle = ft.color;
        ctx.globalAlpha = Math.min(1, ft.life / 18);
        ctx.fillText(ft.text, ft.x, ft.y);
        ctx.restore();
      });

      animId = requestAnimationFrame(gameLoop);
    };

    animId = requestAnimationFrame(gameLoop);
    return () => cancelAnimationFrame(animId);
  }, [gameState, highScore]);

  return (
    <section id="neko-run" className="py-16 border-t-2 border-forest-900 bg-sage-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Indie Game Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border-2 border-forest-900 text-forest-900 font-mono text-xs font-bold mb-3 shadow-coder">
            <Sparkles className="w-3.5 h-3.5 text-sienna-600 animate-spin" />
            <span>Indie Portfolio Mini-Game</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-forest-900 tracking-tight flex items-center justify-center gap-2">
            <span>NEKO&apos;S SUNNY DASH</span>
            <span className="text-2xl">🐾</span>
          </h2>
          <p className="text-sm sm:text-base text-forest-900/80 mt-2 font-medium">
            Hop across crates &amp; floating grass platforms! Capture <span className="font-bold text-sky-700">Fish</span> to switch form, collect <span className="font-bold text-amber-700">Stars</span> for huge points, and grab <span className="font-bold text-rose-600">Paws</span> to heal!
          </p>
        </div>

        {/* Indie Arcade Frame */}
        <div className="max-w-5xl mx-auto bg-white border-2 border-forest-900 rounded-3xl shadow-coder-lg overflow-hidden">
          
          {/* Top Arcade HUD Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-b-2 border-forest-900 bg-sage-200">
            
            {/* Left Stats: Hearts + Score + Distance + Fish/Stars + High Score */}
            <div className="flex flex-wrap items-center gap-2 font-mono">
              <div className="flex items-center gap-1 bg-white border border-forest-900 px-2.5 py-1 rounded-xl shadow-sm">
                {[1, 2, 3].map((idx) => (
                  <Heart
                    key={idx}
                    className={`w-4 h-4 transition-transform ${
                      idx <= hearts ? 'text-rose-500 fill-rose-500 scale-100' : 'text-forest-900/20 scale-90'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-1.5 bg-white border border-forest-900 px-2.5 py-1 rounded-xl shadow-sm">
                <Zap className="w-4 h-4 text-sienna-600" />
                <span className="text-xs font-black text-forest-900">SCORE: {score}</span>
                {combo > 1 && (
                  <span className="ml-0.5 text-[10px] bg-amber-400 text-forest-900 px-1.5 py-0.2 rounded font-black border border-forest-900">
                    x{combo}
                  </span>
                )}
              </div>

              <div className="hidden md:flex items-center gap-2 bg-white border border-forest-900 px-2.5 py-1 rounded-xl shadow-sm text-[11px] font-bold text-forest-900">
                <span>📏 {distanceMeters}m</span>
                <span className="text-forest-900/30">|</span>
                <span>🐟 {fishCount}</span>
                <span className="text-forest-900/30">|</span>
                <span>⭐ {starCount}</span>
              </div>

              <div className="hidden sm:flex items-center gap-1.5 bg-white border border-forest-900 px-2.5 py-1 rounded-xl shadow-sm">
                <Trophy className="w-4 h-4 text-amber-500" />
                <span className="text-xs font-bold text-forest-900">BEST: {highScore}</span>
              </div>
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-2">
              <span className={`px-2.5 py-1 rounded-xl text-xs font-mono font-black border border-forest-900 flex items-center gap-1 shadow-sm transition-all ${
                isCat ? 'bg-sky-100 text-sky-900' : 'bg-amber-100 text-amber-900'
              }`}>
                {isCat ? '🐾 CAT (Low Glide)' : '👤 HUMAN (2x Jump)'}
              </span>

              {gameState === 'playing' || gameState === 'paused' ? (
                <button
                  onClick={() => setGameState(gameState === 'playing' ? 'paused' : 'playing')}
                  className="p-1.5 bg-white border border-forest-900 rounded-lg text-forest-900 hover:bg-sage-100 shadow-sm"
                  title={gameState === 'playing' ? 'Pause' : 'Resume'}
                >
                  {gameState === 'playing' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
              ) : null}

              <button
                onClick={() => setShowLeaderboard(!showLeaderboard)}
                className={`p-1.5 border border-forest-900 rounded-lg text-forest-900 shadow-sm transition ${
                  showLeaderboard ? 'bg-forest-900 text-white' : 'bg-white hover:bg-sage-100'
                }`}
                title="View Leaderboard"
              >
                <Award className="w-4 h-4" />
              </button>
              
              <button
                onClick={() => setMuted(!muted)}
                className="p-1.5 bg-white border border-forest-900 rounded-lg text-forest-900 hover:bg-sage-100 shadow-sm"
                title={muted ? 'Unmute Sound' : 'Mute Sound'}
              >
                {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* 16:9 Widescreen Canvas Viewport */}
          <div className="relative aspect-[16/9] w-full bg-sky-200 overflow-hidden select-none">
            <canvas
              ref={canvasRef}
              width={W}
              height={H}
              className="w-full h-full block"
            />

            {/* IDLE / TITLE OVERLAY */}
            {gameState === 'idle' && !showLeaderboard && (
              <div className="absolute inset-0 bg-forest-950/45 backdrop-blur-[2px] flex flex-col items-center justify-center p-4 sm:p-6 text-center animate-in fade-in">
                <div className="bg-sage-100/95 border-2 border-forest-900 rounded-3xl p-5 sm:p-7 max-w-lg w-full shadow-coder-lg flex flex-col items-center">
                  
                  <img
                    src="./neko_run/ui_logo.png"
                    alt="Neko Run Logo"
                    className="h-20 sm:h-24 object-contain mb-2 drop-shadow"
                  />
                  
                  <p className="text-xs sm:text-sm text-forest-900/90 font-medium leading-relaxed mb-3">
                    Crates &amp; Grass Ledges are <span className="font-bold text-moss-700">safe platforms</span> to land on! Jump hurdles and collect items to adapt!
                  </p>

                  <div className="grid grid-cols-3 gap-2 w-full mb-4 text-center text-[10px] font-mono">
                    <div className="bg-white border border-forest-900 rounded-xl p-2 flex flex-col items-center gap-1">
                      <img src="./neko_run/collectible_fish.png" alt="Fish" className="w-7 h-7 object-contain" />
                      <div className="font-black text-sky-800">Fish</div>
                      <div className="text-forest-900/70">Switch Form</div>
                    </div>
                    <div className="bg-white border border-forest-900 rounded-xl p-2 flex flex-col items-center gap-1">
                      <img src="./neko_run/collectible_star.png" alt="Star" className="w-7 h-7 object-contain" />
                      <div className="font-black text-amber-700">Star</div>
                      <div className="text-forest-900/70">+250x Pts!</div>
                    </div>
                    <div className="bg-white border border-forest-900 rounded-xl p-2 flex flex-col items-center gap-1">
                      <img src="./neko_run/collectible_paw.png" alt="Paw" className="w-7 h-7 object-contain" />
                      <div className="font-black text-rose-700">Paw</div>
                      <div className="text-forest-900/70">+1 Heart!</div>
                    </div>
                  </div>

                  <button
                    onClick={resetGame}
                    className="inline-flex items-center gap-2 px-8 py-3 bg-rose-500 hover:bg-rose-400 text-white font-mono text-sm font-black rounded-2xl border-2 border-forest-900 shadow-coder hover:translate-x-0.5 hover:translate-y-0.5 transition-all"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>START NEKO RUN</span>
                  </button>
                </div>
              </div>
            )}

            {/* PAUSED OVERLAY */}
            {gameState === 'paused' && (
              <div className="absolute inset-0 bg-forest-950/50 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center">
                <div className="bg-white border-2 border-forest-900 rounded-2xl p-6 shadow-coder-lg">
                  <h3 className="text-2xl font-black text-forest-900 font-mono mb-3">GAME PAUSED</h3>
                  <button
                    onClick={() => setGameState('playing')}
                    className="px-6 py-2 bg-sienna-600 text-white font-mono text-xs font-black rounded-xl border-2 border-forest-900 shadow-coder"
                  >
                    RESUME DASH
                  </button>
                </div>
              </div>
            )}

            {/* GAME OVER OVERLAY */}
            {gameState === 'gameover' && !showLeaderboard && (
              <div className="absolute inset-0 bg-forest-950/65 backdrop-blur-sm flex flex-col items-center justify-center p-4 text-center animate-in zoom-in-95">
                <div className="bg-sage-100 border-2 border-forest-900 rounded-3xl p-5 sm:p-6 max-w-md w-full shadow-coder-lg flex flex-col items-center">
                  <div className="w-20 h-20 mb-2 rounded-full bg-white border-2 border-forest-900 overflow-hidden shadow-coder p-1.5">
                    <img src="./neko_run/neko_sad.png" alt="Sad Neko" className="w-full h-full object-contain" />
                  </div>
                  <h3 className="text-2xl font-black text-forest-900 font-mono">RUN COMPLETE!</h3>
                  <p className="text-base font-mono text-sienna-600 mt-0.5 font-black">
                    FINAL SCORE: {score}
                  </p>
                  <div className="mt-1.5 flex items-center gap-3 text-[11px] font-mono font-bold text-forest-900/75 bg-white px-3 py-1 rounded-xl border border-forest-900/20">
                    <span>📏 {distanceMeters}m</span>
                    <span>•</span>
                    <span>🐟 {fishCount} Fish</span>
                    <span>•</span>
                    <span>⭐ {starCount} Stars</span>
                  </div>

                  {!hasSavedScore ? (
                    <form onSubmit={handleSaveScore} className="mt-3 flex items-center gap-2 w-full">
                      <input
                        type="text"
                        value={playerName}
                        onChange={(e) => setPlayerName(e.target.value)}
                        placeholder="Enter name for Leaderboard"
                        maxLength={18}
                        className="flex-1 px-3 py-2 bg-white text-forest-900 text-xs font-mono font-bold rounded-xl border-2 border-forest-900 focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-forest-900 font-mono text-xs font-black rounded-xl border-2 border-forest-900 shadow-coder whitespace-nowrap"
                      >
                        Save Score
                      </button>
                    </form>
                  ) : (
                    <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-600 text-white font-mono text-xs font-bold rounded-xl border-2 border-forest-900 shadow-coder">
                      <Check className="w-3.5 h-3.5" />
                      <span>Saved to Hall of Fame!</span>
                    </div>
                  )}

                  <div className="mt-4 flex items-center gap-3 w-full">
                    <button
                      onClick={resetGame}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-sienna-600 hover:bg-sienna-500 text-white font-mono text-xs font-black rounded-xl border-2 border-forest-900 shadow-coder"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>PLAY AGAIN</span>
                    </button>
                    <button
                      onClick={() => setShowLeaderboard(true)}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-white hover:bg-sage-200 text-forest-900 font-mono text-xs font-bold rounded-xl border-2 border-forest-900 shadow-coder"
                    >
                      <Award className="w-4 h-4 text-amber-500" />
                      <span>Leaderboard</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* LEADERBOARD MODAL */}
            {showLeaderboard && (
              <div className="absolute inset-0 bg-forest-950/75 backdrop-blur-md flex flex-col items-center justify-center p-4 text-center animate-in fade-in">
                <div className="max-w-md w-full bg-white border-2 border-forest-900 rounded-2xl shadow-coder-lg p-5">
                  <div className="flex items-center justify-between border-b-2 border-forest-900/10 pb-3 mb-3">
                    <div className="flex items-center gap-2 font-mono font-black text-sm text-forest-900">
                      <Trophy className="w-4 h-4 text-amber-500" />
                      <span>NEKO RUN HALL OF FAME</span>
                    </div>
                    <button
                      onClick={() => setShowLeaderboard(false)}
                      className="p-1 hover:bg-sage-100 rounded text-forest-900"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="divide-y divide-forest-900/10 max-h-56 overflow-y-auto">
                    {leaderboard.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between py-2 text-xs font-mono">
                        <div className="flex items-center gap-2 font-bold text-forest-900">
                          <span className="w-5 text-center">
                            {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `${idx + 1}.`}
                          </span>
                          <span>{item.name}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-extrabold text-sienna-600">{item.score} pts</span>
                          <span className="text-[10px] text-forest-900/50">{item.date}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => {
                      setShowLeaderboard(false);
                      if (gameState === 'gameover' || gameState === 'idle') resetGame();
                    }}
                    className="mt-4 w-full py-2 bg-forest-900 text-white font-mono text-xs font-bold rounded-xl border border-forest-900 shadow-coder"
                  >
                    Back to Dash
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Controls Footer */}
          <div className="p-4 bg-sage-200 border-t-2 border-forest-900 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-forest-900">
              <span className="font-bold text-forest-900/70">Controls:</span>
              <span className="px-2 py-0.5 bg-white border border-forest-900 rounded font-bold shadow-sm">
                SPACE / ↑ / W : Jump (2x Human)
              </span>
              <span className="px-2 py-0.5 bg-white border border-forest-900 rounded font-bold shadow-sm">
                Fish : Switch Form
              </span>
              <span className="px-2 py-0.5 bg-white border border-forest-900 rounded font-bold shadow-sm">
                Stars : +250x Pts
              </span>
              <span className="px-2 py-0.5 bg-white border border-forest-900 rounded font-bold shadow-sm">
                SHIFT / ↓ / S : Switch / Fast Drop
              </span>
            </div>

            <div className="flex items-center gap-2 ml-auto">
              <button
                onClick={performJump}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-black rounded-xl border-2 border-forest-900 shadow-coder active:translate-y-0.5"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>JUMP</span>
              </button>

              <button
                onClick={() => setForm(!isCat, 'manual')}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-forest-900 font-mono text-xs font-black rounded-xl border-2 border-forest-900 shadow-coder active:translate-y-0.5"
              >
                <ArrowDown className="w-3.5 h-3.5" />
                <span>{isCat ? 'HUMAN' : 'CAT'}</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
