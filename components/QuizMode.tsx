'use client';

import React, { useCallback, useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  ChevronRight,
  Flame,
  RotateCcw,
  Star,
  Trophy,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  ANTONYM_PAIRS,
  shuffleArray,
  type AntonymPair,
  type AntonymWord,
} from '@/lib/antonyms';
import { AntonymScene } from '@/components/AntonymScene';
import { ConfettiBurst } from '@/components/ConfettiBurst';
import {
  playCorrectSound,
  playVictorySound,
  playWrongSound,
  speakTurkish,
} from '@/lib/audio';

interface QuizModeProps {
  soundEnabled: boolean;
}

interface QuizQuestion {
  pair: AntonymPair;
  targetSide: 'a' | 'b';
  targetWord: AntonymWord;
  correctAnswer: string;
  options: string[];
}

function buildQuizQuestions(deterministic = false): QuizQuestion[] {
  if (deterministic) {
    const chosenPairs = [
      ANTONYM_PAIRS[1], // Sıcak / Soğuk
      ANTONYM_PAIRS[3], // Hızlı / Yavaş
      ANTONYM_PAIRS[7], // Mutlu / Üzgün
      ANTONYM_PAIRS[2], // Gündüz / Gece
      ANTONYM_PAIRS[8], // Yukarı / Aşağı
    ];
    return chosenPairs.map((pair, idx) => {
      const targetSide: 'a' | 'b' = idx % 2 === 0 ? 'a' : 'b';
      const targetWord = targetSide === 'a' ? pair.wordA : pair.wordB;
      const oppositeWord = targetSide === 'a' ? pair.wordB : pair.wordA;
      const distractorPool = ANTONYM_PAIRS.filter((p) => p.id !== pair.id).map(
        (p) => p.wordA.text
      );
      const d1 = distractorPool[idx % distractorPool.length];
      const d2 = distractorPool[(idx + 3) % distractorPool.length];
      const rawOptions = [oppositeWord.text, d1, d2];
      // Deterministic rotation so correct answer isn't always first
      const shift = idx % 3;
      const options = [
        rawOptions[shift],
        rawOptions[(shift + 1) % 3],
        rawOptions[(shift + 2) % 3],
      ];

      return {
        pair,
        targetSide,
        targetWord,
        correctAnswer: oppositeWord.text,
        options,
      };
    });
  }

  const chosenPairs = shuffleArray(ANTONYM_PAIRS).slice(0, 5);

  return chosenPairs.map((pair) => {
    const targetSide: 'a' | 'b' = Math.random() > 0.5 ? 'a' : 'b';
    const targetWord = targetSide === 'a' ? pair.wordA : pair.wordB;
    const oppositeWord = targetSide === 'a' ? pair.wordB : pair.wordA;

    const distractorPool = ANTONYM_PAIRS.filter((p) => p.id !== pair.id).flatMap(
      (p) => [p.wordA.text, p.wordB.text]
    );
    const distractors = shuffleArray(distractorPool).slice(0, 2);
    const options = shuffleArray([oppositeWord.text, ...distractors]);

    return {
      pair,
      targetSide,
      targetWord,
      correctAnswer: oppositeWord.text,
      options,
    };
  });
}

export function QuizMode({ soundEnabled }: QuizModeProps) {
  const [questions, setQuestions] = useState<QuizQuestion[]>(() =>
    buildQuizQuestions(true)
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);

  const startQuiz = useCallback(() => {
    setQuestions(buildQuizQuestions(false));
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setCorrectCount(0);
    setIsFinished(false);
  }, []);

  const currentQ = questions[currentIndex];
  const hasAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQ.correctAnswer;

  const handleSelectOption = (option: string) => {
    if (hasAnswered) return;
    setSelectedOption(option);

    if (option === currentQ.correctAnswer) {
      const nextStreak = streak + 1;
      setScore((prev) => prev + 10);
      setStreak(nextStreak);
      setBestStreak((prev) => Math.max(prev, nextStreak));
      setCorrectCount((prev) => prev + 1);
      setConfettiKey((k) => k + 1);
      playCorrectSound(soundEnabled);
    } else {
      setStreak(0);
      playWrongSound(soundEnabled);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setIsFinished(true);
      if (correctCount >= 3) {
        setConfettiKey((k) => k + 1);
        playVictorySound(soundEnabled);
      }
    }
  };

  if (isFinished) {
    const encouragement =
      correctCount === 5
        ? 'Muhteşem! Bütün zıt anlamlı kelimeleri tam puanla bildin!'
        : correctCount >= 3
          ? 'Harika iş çıkardın! Zıt anlamlı kelimelerde çok iyisin.'
          : 'Güzel deneme! Kartları tekrar inceleyip yeniden yarışalım.';

    return (
      <section aria-label="Test Özeti" className="max-w-2xl mx-auto">
        <ConfettiBurst triggerKey={confettiKey} />

        <motion.div
          initial={{ scale: 0.94, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 240, damping: 20 }}
          className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-8 sm:p-10 text-center space-y-6"
        >
          <div className="w-20 h-20 rounded-3xl bg-amber-100 text-amber-500 flex items-center justify-center mx-auto">
            <Trophy className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-3xl font-extrabold text-slate-900">
              Mini Test Tamamlandı!
            </h2>
            <p className="text-base text-slate-600 max-w-md mx-auto">
              {encouragement}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 py-4 border-y border-slate-100">
            <div className="space-y-1">
              <div className="text-xs font-bold text-slate-500">Toplam Puan</div>
              <div className="font-display text-3xl font-extrabold text-sky-600 tabular-nums">
                {score}
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-xs font-bold text-slate-500">Doğru Sayısı</div>
              <div className="font-display text-3xl font-extrabold text-emerald-600 tabular-nums">
                {correctCount} / 5
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-xs font-bold text-slate-500">En İyi Seri</div>
              <div className="font-display text-3xl font-extrabold text-amber-500 tabular-nums">
                {bestStreak}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={startQuiz}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[52px] rounded-2xl bg-sky-500 hover:bg-sky-600 active:scale-95 text-white font-extrabold text-base transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Tekrar Oyna</span>
          </button>
        </motion.div>
      </section>
    );
  }

  return (
    <section aria-label="Mini Test" className="max-w-3xl mx-auto space-y-6">
      <ConfettiBurst triggerKey={confettiKey} />

      {/* Score & Streak Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white rounded-3xl border border-slate-200/80 px-6 py-4 shadow-sm">
        <span className="font-display text-base font-extrabold text-slate-700 tabular-nums">
          Soru {currentIndex + 1} / {questions.length}
        </span>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-1.5 text-base font-extrabold text-sky-600 tabular-nums">
            <Star className="w-5 h-5 fill-sky-400 text-sky-500" />
            <span>Puan: {score}</span>
          </div>
          <div className="flex items-center gap-1.5 text-base font-extrabold text-amber-600 tabular-nums">
            <Flame className="w-5 h-5 fill-amber-400 text-amber-500" />
            <span>Seri: {streak}</span>
          </div>
        </div>
      </div>

      {/* Question Card */}
      <motion.div
        key={currentIndex}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-6"
      >
        {/* Visual Clue Stage */}
        <div
          className={`relative w-full h-56 rounded-2xl overflow-hidden flex items-center justify-center ${currentQ.targetWord.stageBgClass}`}
        >
          <AntonymScene
            sceneId={currentQ.pair.id}
            side={currentQ.targetSide}
          />
          <button
            type="button"
            onClick={() => speakTurkish(currentQ.targetWord.text)}
            aria-label={`${currentQ.targetWord.text} kelimesini sesli dinle`}
            className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/90 hover:bg-white text-slate-700 text-xs font-bold shadow-sm transition-colors cursor-pointer"
          >
            <Volume2 className="w-4 h-4 text-sky-600" />
            <span>Dinle</span>
          </button>
        </div>

        {/* Target Word & Prompt */}
        <div className="text-center space-y-2">
          <div
            className={`font-display text-4xl sm:text-5xl font-extrabold ${
              currentQ.targetWord.isDarkStage
                ? 'text-indigo-700'
                : currentQ.targetWord.textColorClass
            }`}
          >
            {currentQ.targetWord.text}
          </div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-700">
            Bu kelimenin zıt anlamlısı hangisidir?
          </h2>
        </div>

        {/* 3 Multiple Choice Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {currentQ.options.map((option) => {
            const isSelected = selectedOption === option;
            const isRightOption = option === currentQ.correctAnswer;

            let btnStyle =
              'bg-slate-50 border-slate-200 hover:border-sky-400 hover:bg-sky-50 text-slate-800';
            if (hasAnswered) {
              if (isRightOption) {
                btnStyle =
                  'bg-emerald-50 border-emerald-500 text-emerald-800';
              } else if (isSelected && !isRightOption) {
                btnStyle = 'bg-rose-50 border-rose-400 text-rose-800';
              } else {
                btnStyle =
                  'bg-slate-50 border-slate-200 text-slate-400 opacity-70';
              }
            }

            return (
              <motion.button
                key={option}
                type="button"
                disabled={hasAnswered}
                onClick={() => handleSelectOption(option)}
                animate={
                  hasAnswered && isSelected && !isRightOption
                    ? { x: [-6, 6, -4, 4, 0] }
                    : { x: 0 }
                }
                transition={{ duration: 0.28 }}
                className={`flex items-center justify-center gap-2 px-5 py-4 min-h-[60px] rounded-2xl border-2 font-display text-xl font-extrabold transition-all cursor-pointer disabled:cursor-default active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 ${btnStyle}`}
              >
                <span>{option}</span>
                {hasAnswered && isRightOption && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                )}
                {hasAnswered && isSelected && !isRightOption && (
                  <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Answer Feedback & Next Button */}
        {hasAnswered && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl px-5 py-4 border ${
              isCorrect
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-amber-50 border-amber-200 text-amber-900'
            }`}
          >
            <div className="font-bold text-base text-center sm:text-left">
              {isCorrect ? (
                <span>Harika! Doğru cevap +10 Puan!</span>
              ) : (
                <span>
                  Doğru cevap:{' '}
                  <span className="font-extrabold underline">
                    {currentQ.correctAnswer}
                  </span>
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-6 py-2.5 min-h-[44px] rounded-2xl bg-sky-500 hover:bg-sky-600 active:scale-95 text-white font-extrabold text-sm transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>
                {currentIndex + 1 < questions.length
                  ? 'Sonraki Soru'
                  : 'Sonuçları Gör'}
              </span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
