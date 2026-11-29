'use client';

import React, { useEffect, useState } from 'react';

interface NekoCompanionProps {
  sectionKey: string;
  caption?: string;
  preferForm?: 'human' | 'cat' | 'random';
  variant?: 'inline' | 'badge' | 'track';
}

const EXPRESSIONS = ['waving', 'happy', 'thinking', 'explaining', 'content', 'love', 'sleeping', 'surprised'] as const;
const QUOTES_HUMAN = [
  'Shipped cleanly! 🚀',
  'SFDX + Python ⚡',
  'Neko says hi! 🐾',
  'Click to meow! 🐾',
  'Coffee & Code ☕'
];
const QUOTES_CAT = [
  'Purr-fect commit! 🐾',
  'Catching fish! 🐟',
  'Nap time? 💤',
  'Meow DevOps! ✨',
  'Ducking bugs! 🐛'
];

export default function NekoCompanion({
  sectionKey,
  caption,
  preferForm = 'random',
  variant = 'badge'
}: NekoCompanionProps) {
  const [form, setForm] = useState<'human' | 'cat'>('human');
  const [action, setAction] = useState<'run' | 'hop' | 'chibi'>('run');
  const [expression, setExpression] = useState<string>('happy');
  const [frame, setFrame] = useState(1);
  const [swirling, setSwirling] = useState(false);
  const [quote, setQuote] = useState<string>('');
  const [showQuote, setShowQuote] = useState(false);

  // Randomize form, action, and expression on client mount so each visit feels alive!
  useEffect(() => {
    const pickedForm: 'human' | 'cat' =
      preferForm === 'random' ? (Math.random() > 0.48 ? 'cat' : 'human') : preferForm;
    const actions: Array<'run' | 'hop' | 'chibi'> = ['run', 'hop', 'chibi'];
    const pickedAction = variant === 'track' ? 'run' : actions[Math.floor(Math.random() * actions.length)];
    const pickedExpr = EXPRESSIONS[Math.floor(Math.random() * EXPRESSIONS.length)];

    setForm(pickedForm);
    setAction(pickedAction);
    setExpression(pickedExpr);
    setQuote(
      caption ||
        (pickedForm === 'cat'
          ? QUOTES_CAT[Math.floor(Math.random() * QUOTES_CAT.length)]
          : QUOTES_HUMAN[Math.floor(Math.random() * QUOTES_HUMAN.length)])
    );
  }, [sectionKey, preferForm, variant, caption]);

  // Sprite frame animator for running human / cat sprites
  useEffect(() => {
    if (action !== 'run') return;
    const maxFrames = form === 'cat' ? 6 : 5;
    const interval = setInterval(() => {
      setFrame((prev) => (prev >= maxFrames ? 1 : prev + 1));
    }, form === 'cat' ? 95 : 110);
    return () => clearInterval(interval);
  }, [action, form]);

  const handleToggleForm = () => {
    setSwirling(true);
    const nextForm = form === 'human' ? 'cat' : 'human';
    setForm(nextForm);
    setFrame(1);
    setQuote(
      nextForm === 'cat'
        ? QUOTES_CAT[Math.floor(Math.random() * QUOTES_CAT.length)]
        : QUOTES_HUMAN[Math.floor(Math.random() * QUOTES_HUMAN.length)]
    );
    setShowQuote(true);
    setTimeout(() => setSwirling(false), 380);
    setTimeout(() => setShowQuote(false), 2000);
  };

  const getSpritePath = () => {
    if (form === 'cat') {
      if (action === 'run') return `./neko_run/cat_run_0${Math.min(frame, 6)}.png`;
      if (action === 'hop') return './neko_run/cat_jump.png';
      return './neko_run/cat_duck.png';
    } else {
      if (action === 'run') return `./neko_run/human_run_0${Math.min(frame, 5)}.png`;
      if (action === 'hop') return './neko_run/human_jump.png';
      return `./avatar_sprites/${expression}.png`;
    }
  };

  if (variant === 'track') {
    return (
      <div
        onClick={handleToggleForm}
        onMouseEnter={() => setShowQuote(true)}
        onMouseLeave={() => setShowQuote(false)}
        className="relative inline-flex items-center gap-2 cursor-pointer select-none group"
        title="Click Neko to switch Human / Cat form!"
      >
        <div className="relative w-28 h-14 bg-white border-2 border-forest-900 rounded-2xl px-2 flex items-end overflow-hidden shadow-coder">
          {/* Tiny meadow grass bar */}
          <div className="absolute bottom-0 inset-x-0 h-2 bg-moss-600/80 border-t border-forest-900/30" />
          <div className="relative z-10 mb-1 animate-neko-patrol">
            <img
              src={getSpritePath()}
              alt={`Neko ${form}`}
              className="w-10 h-10 object-contain"
            />
          </div>
          {swirling && (
            <img
              src="./neko_run/transform_swirl.png"
              alt="Transform"
              className="absolute inset-0 m-auto w-10 h-10 object-contain animate-spin z-20"
            />
          )}
        </div>
        {(showQuote || caption) && (
          <span className="hidden sm:inline-block bg-white border-2 border-forest-900 text-forest-900 font-mono text-[10px] font-bold px-2.5 py-1 rounded-xl shadow-coder whitespace-nowrap">
            {quote}
          </span>
        )}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={handleToggleForm}
      onMouseEnter={() => setShowQuote(true)}
      onMouseLeave={() => setShowQuote(false)}
      className="relative inline-flex items-center gap-2 bg-white hover:bg-sage-50 border-2 border-forest-900 rounded-2xl px-2.5 py-1.5 shadow-coder hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer select-none"
      title="Click Neko to switch between Human & Cat form!"
    >
      <div
        className={`relative w-10 h-10 flex items-center justify-center ${
          action === 'hop' ? 'animate-neko-hop' : action === 'chibi' ? 'animate-neko-float' : ''
        }`}
      >
        <img
          src={getSpritePath()}
          alt={`Neko ${form}`}
          className="w-full h-full object-contain"
        />
        {swirling && (
          <img
            src="./neko_run/transform_swirl.png"
            alt="Transform"
            className="absolute inset-0 m-auto w-10 h-10 object-contain animate-spin"
          />
        )}
      </div>

      <div className="text-left font-mono leading-tight pr-1">
        <div className="text-[10px] font-black text-forest-900 uppercase tracking-wider flex items-center gap-1">
          <span>{form === 'cat' ? '🐾 Cat Neko' : '👤 Human Neko'}</span>
        </div>
        <div className="text-[10px] font-bold text-sienna-600">
          {showQuote ? quote : caption || 'Click to transform!'}
        </div>
      </div>
    </button>
  );
}
