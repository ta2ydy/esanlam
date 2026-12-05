'use client';

import React, { useCallback, useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  RefreshCw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import { ANTONYM_PAIRS, shuffleArray, type AntonymPair } from '@/lib/antonyms';
import { ConfettiBurst } from '@/components/ConfettiBurst';
import {
  playCorrectSound,
  playVictorySound,
  playWrongSound,
  speakTurkish,
} from '@/lib/audio';

interface MatchingModeProps {
  soundEnabled: boolean;
}

interface RightWordItem {
  pairId: string;
  text: string;
}

const PRAISE_MESSAGES = [
  'Harika!',
  'Süpersin!',
  'Doğru Eşleşme!',
  'Mükemmel!',
  'Aferin Sana!',
];

function createRound(deterministic = false) {
  if (deterministic) {
    const selected = ANTONYM_PAIRS.slice(0, 5);
    const leftItems = selected.map((pair, idx) => ({
      pair,
      leftWord: idx % 2 === 1 ? pair.wordB.text : pair.wordA.text,
      rightWord: idx % 2 === 1 ? pair.wordA.text : pair.wordB.text,
    }));
    const deterministicRightOrder = [2, 0, 4, 1, 3].map((i) => ({
      pairId: leftItems[i].pair.id,
      text: leftItems[i].rightWord,
    }));
    return {
      pairs: leftItems.map((i) => ({ pair: i.pair, text: i.leftWord })),
      rightColumn: deterministicRightOrder,
    };
  }

  const selected = shuffleArray(ANTONYM_PAIRS).slice(0, 5);
  const leftItems = selected.map((pair) => {
    const flipSide = Math.random() > 0.5;
    return {
      pair,
      leftWord: flipSide ? pair.wordB.text : pair.wordA.text,
      rightWord: flipSide ? pair.wordA.text : pair.wordB.text,
    };
  });

  const rightColumn: RightWordItem[] = shuffleArray(
    leftItems.map((item) => ({
      pairId: item.pair.id,
      text: item.rightWord,
    }))
  );

  return {
    pairs: leftItems.map((i) => ({ pair: i.pair, text: i.leftWord })),
    rightColumn,
  };
}

export function MatchingMode({ soundEnabled }: MatchingModeProps) {
  const [round, setRound] = useState<{
    pairs: { pair: AntonymPair; text: string }[];
    rightColumn: RightWordItem[];
  }>(() => createRound(true));

  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongPair, setWrongPair] = useState<{
    leftId: string;
    rightId: string;
  } | null>(null);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error' | 'info';
    message: string;
  }>({
    type: 'info',
    message: 'Soldan bir kelime seç ve sağdaki zıt anlamlısıyla eşleştir!',
  });
  const [confettiKey, setConfettiKey] = useState(0);
  const [draggedLeftId, setDraggedLeftId] = useState<string | null>(null);
  const [dragOverRightId, setDragOverRightId] = useState<string | null>(null);

  const startNewRound = useCallback(() => {
    setRound(createRound(false));
    setSelectedLeftId(null);
    setMatchedIds([]);
    setWrongPair(null);
    setDraggedLeftId(null);
    setDragOverRightId(null);
    setFeedback({
      type: 'info',
      message: 'Soldan bir kelime seç ve sağdaki zıt anlamlısıyla eşleştir!',
    });
  }, []);

  const attemptMatch = (leftId: string, rightId: string) => {
    if (matchedIds.includes(leftId) || matchedIds.includes(rightId)) return;

    if (leftId === rightId) {
      const nextMatched = [...matchedIds, leftId];
      setMatchedIds(nextMatched);
      setSelectedLeftId(null);
      setWrongPair(null);
      setConfettiKey((k) => k + 1);

      if (nextMatched.length === 5) {
        playVictorySound(soundEnabled);
        setFeedback({
          type: 'success',
          message: 'Tebrikler! Tüm zıt anlamlı kelimeleri başarıyla eşleştirdin!',
        });
      } else {
        playCorrectSound(soundEnabled);
        const praise =
          PRAISE_MESSAGES[nextMatched.length % PRAISE_MESSAGES.length];
        setFeedback({
          type: 'success',
          message: praise,
        });
      }
    } else {
      playWrongSound(soundEnabled);
      setWrongPair({ leftId, rightId });
      setFeedback({
        type: 'error',
        message: 'Tekrar Dene!',
      });
      setTimeout(() => {
        setWrongPair(null);
      }, 550);
    }
  };

  const handleRightClick = (rightId: string) => {
    if (matchedIds.includes(rightId)) return;
    if (!selectedLeftId) {
      setFeedback({
        type: 'info',
        message: 'Önce sol sütundan bir kelime seçmelisin.',
      });
      return;
    }
    attemptMatch(selectedLeftId, rightId);
  };

  const isAllMatched = matchedIds.length === 5;

  return (
    <section aria-label="Eşleştirme Oyunu" className="space-y-6">
      <ConfettiBurst triggerKey={confettiKey} />

      {/* Game Header Card */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white rounded-3xl border border-slate-200/80 px-6 py-4 shadow-sm">
        <div className="space-y-1">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
            Zıt Anlamlıları Eşleştir
          </h2>
          <p className="text-sm text-slate-600">
            Soldaki kelimeye tıkla (veya sürükle) ve sağdaki zıt anlamlısını bul.
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <span className="text-sm font-bold text-slate-600 tabular-nums whitespace-nowrap">
            Eşleşen: {matchedIds.length} / 5
          </span>
          <button
            type="button"
            onClick={startNewRound}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-2xl bg-sky-500 hover:bg-sky-600 active:scale-95 text-white font-bold text-sm transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Yeni Kelimeler</span>
          </button>
        </div>
      </div>

      {/* Live Feedback Banner */}
      <motion.div
        key={feedback.message + matchedIds.length}
        initial={{ scale: 0.97, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.18 }}
        className={`flex items-center justify-center gap-2.5 rounded-2xl px-5 py-3.5 font-bold text-base border ${
          feedback.type === 'success'
            ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
            : feedback.type === 'error'
              ? 'bg-rose-50 border-rose-200 text-rose-700'
              : 'bg-sky-50 border-sky-200 text-sky-800'
        }`}
      >
        {feedback.type === 'success' && <CheckCircle2 className="w-5 h-5 shrink-0" />}
        {feedback.type === 'error' && <XCircle className="w-5 h-5 shrink-0" />}
        {feedback.type === 'info' && <Sparkles className="w-5 h-5 shrink-0" />}
        <span>{feedback.message}</span>
      </motion.div>

      {/* Two-Column Matching Board */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-8 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10">
          {/* Left Column */}
          <div className="space-y-3">
            <h3 className="text-sm font-extrabold text-slate-500 px-1">
              1. Kelimeler (Seç veya Sürükle)
            </h3>
            <div className="space-y-3">
              {round.pairs.map(({ pair, text }) => {
                const isMatched = matchedIds.includes(pair.id);
                const isSelected = selectedLeftId === pair.id;
                const isWrong = wrongPair?.leftId === pair.id;

                return (
                  <motion.div
                    key={pair.id}
                    animate={
                      isWrong
                        ? { x: [-8, 8, -6, 6, 0] }
                        : { x: 0 }
                    }
                    transition={{ duration: 0.32 }}
                  >
                    <div
                      draggable={!isMatched}
                      onDragStart={() => {
                        setDraggedLeftId(pair.id);
                        setSelectedLeftId(pair.id);
                      }}
                      onDragEnd={() => {
                        setDraggedLeftId(null);
                        setDragOverRightId(null);
                      }}
                      className={`flex items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 min-h-[64px] transition-all ${
                        isMatched
                          ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                          : isWrong
                            ? 'bg-rose-50 border-rose-400 text-rose-800'
                            : isSelected
                              ? 'bg-sky-50 border-sky-500 text-sky-900 shadow-sm scale-[1.01]'
                              : 'bg-slate-50/70 border-slate-200 hover:border-sky-300 hover:bg-sky-50/40 text-slate-800'
                      } ${!isMatched ? 'cursor-grab active:cursor-grabbing' : ''}`}
                    >
                      <button
                        type="button"
                        disabled={isMatched}
                        onClick={() =>
                          setSelectedLeftId((prev) =>
                            prev === pair.id ? null : pair.id
                          )
                        }
                        className="flex-1 text-left font-display text-xl font-extrabold cursor-pointer disabled:cursor-default focus-visible:outline-none"
                      >
                        {text}
                      </button>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => speakTurkish(text)}
                          aria-label={`${text} kelimesini sesli dinle`}
                          className="p-2 rounded-xl text-slate-500 hover:text-sky-600 hover:bg-white transition-colors cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                        {isMatched && (
                          <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-3">
            <h3 className="text-sm font-extrabold text-slate-500 px-1">
              2. Zıt Anlamlıları (Eşleştirmek için Tıkla veya Bırak)
            </h3>
            <div className="space-y-3">
              {round.rightColumn.map((item) => {
                const isMatched = matchedIds.includes(item.pairId);
                const isWrong = wrongPair?.rightId === item.pairId;
                const isDragOver = dragOverRightId === item.pairId;

                return (
                  <motion.div
                    key={item.pairId}
                    animate={
                      isWrong
                        ? { x: [-8, 8, -6, 6, 0] }
                        : { x: 0 }
                    }
                    transition={{ duration: 0.32 }}
                  >
                    <div
                      onDragOver={(e) => {
                        if (!isMatched) {
                          e.preventDefault();
                          setDragOverRightId(item.pairId);
                        }
                      }}
                      onDragLeave={() => setDragOverRightId(null)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setDragOverRightId(null);
                        if (draggedLeftId) {
                          attemptMatch(draggedLeftId, item.pairId);
                        }
                      }}
                      className={`flex items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 min-h-[64px] transition-all ${
                        isMatched
                          ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                          : isWrong
                            ? 'bg-rose-50 border-rose-400 text-rose-800'
                            : isDragOver
                              ? 'bg-amber-50 border-amber-400 text-amber-900 scale-[1.02]'
                              : selectedLeftId
                                ? 'bg-white border-sky-200 hover:border-amber-400 hover:bg-amber-50/50 text-slate-800'
                                : 'bg-slate-50/70 border-slate-200 hover:border-slate-300 text-slate-800'
                      }`}
                    >
                      <button
                        type="button"
                        disabled={isMatched}
                        onClick={() => handleRightClick(item.pairId)}
                        className="flex-1 text-left font-display text-xl font-extrabold cursor-pointer disabled:cursor-default focus-visible:outline-none"
                      >
                        {item.text}
                      </button>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => speakTurkish(item.text)}
                          aria-label={`${item.text} kelimesini sesli dinle`}
                          className="p-2 rounded-xl text-slate-500 hover:text-sky-600 hover:bg-white transition-colors cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                        {isMatched && (
                          <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Completion CTA */}
        {isAllMatched && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            <p className="font-display text-lg font-extrabold text-emerald-700">
              Hepsini doğru bildin! Yeni kelimelerle oynamaya devam edelim mi?
            </p>
            <button
              type="button"
              onClick={startNewRound}
              className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-2xl bg-amber-400 hover:bg-amber-500 active:scale-95 text-slate-900 font-extrabold text-base transition-all cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Yeni Kelimeler Getir</span>
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
