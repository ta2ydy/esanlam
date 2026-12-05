'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeftRight, Volume2 } from 'lucide-react';
import { ANTONYM_PAIRS, type AntonymPair } from '@/lib/antonyms';
import { AntonymScene } from '@/components/AntonymScene';
import { playFlipSound, speakTurkish } from '@/lib/audio';

interface ExploreModeProps {
  soundEnabled: boolean;
}

export function ExploreMode({ soundEnabled }: ExploreModeProps) {
  const [sides, setSides] = useState<Record<string, 'a' | 'b'>>({});
  const [exploredIds, setExploredIds] = useState<Record<string, boolean>>({});
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const exploredCount = Object.keys(exploredIds).length;

  const toggleCard = (pairId: string) => {
    playFlipSound(soundEnabled);
    setSides((prev) => ({
      ...prev,
      [pairId]: prev[pairId] === 'b' ? 'a' : 'b',
    }));
    setExploredIds((prev) => ({
      ...prev,
      [pairId]: true,
    }));
  };

  const flipAllCards = () => {
    playFlipSound(soundEnabled);
    const anyOnA = ANTONYM_PAIRS.some((p) => (sides[p.id] ?? 'a') === 'a');
    const nextSide: 'a' | 'b' = anyOnA ? 'b' : 'a';
    const nextSides: Record<string, 'a' | 'b'> = {};
    const nextExplored: Record<string, boolean> = {};
    ANTONYM_PAIRS.forEach((p) => {
      nextSides[p.id] = nextSide;
      nextExplored[p.id] = true;
    });
    setSides(nextSides);
    setExploredIds(nextExplored);
  };

  const handleListen = (pair: AntonymPair, side: 'a' | 'b') => {
    const active = side === 'a' ? pair.wordA : pair.wordB;
    const opposite = side === 'a' ? pair.wordB : pair.wordA;
    const phrase = `${active.text}. Zıt anlamlısı: ${opposite.text}.`;

    speakTurkish(
      phrase,
      () => setSpeakingId(pair.id),
      () => setSpeakingId((curr) => (curr === pair.id ? null : curr))
    );
  };

  return (
    <section aria-label="Keşfet Kartları" className="space-y-6">
      {/* Compact toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white rounded-3xl border border-slate-200/80 px-6 py-4 shadow-sm">
        <div className="space-y-1">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
            Dokun, Çevir ve Zıttını Keşfet
          </h2>
          <p className="text-sm text-slate-600">
            Kartların üzerine tıkla veya{' '}
            <span className="font-bold text-sky-600">Zıttını Gör</span>{' '}
            düğmesine bas; animasyonların nasıl değiştiğini izle.
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <span className="text-sm font-bold text-slate-600 tabular-nums whitespace-nowrap">
            Keşfedilen: {exploredCount} / {ANTONYM_PAIRS.length}
          </span>
          <button
            type="button"
            onClick={flipAllCards}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-2xl bg-sky-50 text-sky-700 hover:bg-sky-100 active:scale-95 font-bold text-sm transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
          >
            <ArrowLeftRight className="w-4 h-4" />
            <span>Tümünü Çevir</span>
          </button>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ANTONYM_PAIRS.map((pair, index) => {
          const activeSide = sides[pair.id] ?? 'a';
          const activeWord = activeSide === 'a' ? pair.wordA : pair.wordB;
          const otherWord = activeSide === 'a' ? pair.wordB : pair.wordA;
          const isSpeaking = speakingId === pair.id;
          const isDark = Boolean(activeWord.isDarkStage);

          return (
            <motion.article
              key={pair.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: index * 0.03 }}
              className="group bg-white rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow p-5 flex flex-col justify-between gap-4"
            >
              {/* Quiet unboxed metadata header */}
              <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                <span>
                  {String(index + 1).padStart(2, '0')} · {pair.category}
                </span>
                <span className="text-slate-400">
                  {pair.wordA.text} / {pair.wordB.text}
                </span>
              </div>

              {/* Interactive Animated Stage */}
              <button
                type="button"
                onClick={() => toggleCard(pair.id)}
                aria-label={`${activeWord.text} kartını çevir, zıttı ${otherWord.text}`}
                className={`relative w-full h-48 rounded-2xl overflow-hidden transition-colors duration-300 cursor-pointer flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 ${activeWord.stageBgClass}`}
              >
                <AntonymScene sceneId={pair.id} side={activeSide} />
                <span
                  className={`absolute bottom-2.5 right-3 text-xs font-bold px-2.5 py-1 rounded-xl transition-opacity ${
                    isDark
                      ? 'bg-white/15 text-indigo-100'
                      : 'bg-white/85 text-slate-600'
                  }`}
                >
                  Dokun ve değiştir
                </span>
              </button>

              {/* Word & Example */}
              <div className="space-y-1.5 px-1">
                <div className="flex items-baseline justify-between gap-2">
                  <motion.h3
                    key={`${pair.id}-${activeSide}`}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                    className={`font-display text-3xl font-extrabold tracking-tight ${activeWord.textColorClass}`}
                  >
                    {activeWord.text}
                  </motion.h3>
                  <span className="text-sm font-bold text-slate-400 whitespace-nowrap">
                    Zıttı:{' '}
                    <span className="text-slate-700">{otherWord.text}</span>
                  </span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed min-h-[42px]">
                  {activeWord.example}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => toggleCard(pair.id)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-2xl bg-amber-400 hover:bg-amber-500 active:scale-95 text-slate-900 font-extrabold text-sm transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                >
                  <ArrowLeftRight className="w-4 h-4 shrink-0" />
                  <span>Zıttını Gör</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleListen(pair, activeSide)}
                  className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-2xl font-bold text-sm transition-all cursor-pointer whitespace-nowrap active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 ${
                    isSpeaking
                      ? 'bg-emerald-500 text-white'
                      : 'bg-sky-50 hover:bg-sky-100 text-sky-700'
                  }`}
                >
                  <Volume2 className="w-4 h-4 shrink-0" />
                  <span>{isSpeaking ? 'Dinleniyor...' : 'Sesli Dinle'}</span>
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
