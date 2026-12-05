'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Compass,
  Gamepad2,
  HelpCircle,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { PlayfulLogo } from '@/components/AntonymScene';
import { ExploreMode } from '@/components/ExploreMode';
import { MatchingMode } from '@/components/MatchingMode';
import { QuizMode } from '@/components/QuizMode';

type AppMode = 'explore' | 'match' | 'quiz';

const TABS: { id: AppMode; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'explore', label: 'Keşfet', icon: Compass },
  { id: 'match', label: 'Eşleştirme Oyunu', icon: Gamepad2 },
  { id: 'quiz', label: 'Mini Test', icon: HelpCircle },
];

export function AntonymApp() {
  const [activeMode, setActiveMode] = useState<AppMode>('explore');
  const [soundEnabled, setSoundEnabled] = useState(true);

  return (
    <div className="min-h-screen flex flex-col">
      {/* 3-Zone Responsive Header */}
      <header className="md:sticky md:top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap md:flex-nowrap items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Brand Wordmark & Playful Animated Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <motion.div
              whileHover={{ rotate: [0, -8, 8, 0] }}
              transition={{ duration: 0.4 }}
            >
              <PlayfulLogo />
            </motion.div>
            <h1 className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap">
              Zıt Anlamlı Kelimeler Dünyası
            </h1>
          </div>

          {/* Zone 2: Navigation Tabs */}
          <nav
            aria-label="Uygulama Bölümleri"
            className="order-3 md:order-2 w-full md:w-auto flex items-center justify-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveMode(tab.id)}
                  className={`relative flex-1 md:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2 min-h-[42px] rounded-xl text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 ${
                    isActive
                      ? 'text-slate-900'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 bg-white rounded-xl shadow-sm"
                    />
                  )}
                  <Icon className="relative z-10 w-4 h-4 shrink-0 text-sky-600" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Sound Effects Toggle */}
          <div className="order-2 md:order-3 shrink-0">
            <button
              type="button"
              onClick={() => setSoundEnabled((prev) => !prev)}
              aria-pressed={soundEnabled}
              className={`inline-flex items-center gap-2 px-3.5 py-2 min-h-[42px] rounded-2xl text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 ${
                soundEnabled
                  ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4 shrink-0" />
              ) : (
                <VolumeX className="w-4 h-4 shrink-0" />
              )}
              <span>{soundEnabled ? 'Sesler Açık' : 'Sesler Kapalı'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMode}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            {activeMode === 'explore' && (
              <ExploreMode soundEnabled={soundEnabled} />
            )}
            {activeMode === 'match' && (
              <MatchingMode soundEnabled={soundEnabled} />
            )}
            {activeMode === 'quiz' && <QuizMode soundEnabled={soundEnabled} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Clean Turkish Footer */}
      <footer className="border-t border-slate-200/70 bg-white/70 py-5 text-center text-xs font-semibold text-slate-500">
        Zıt Anlamlı Kelimeler Dünyası · Eğlenceli Türkçe Öğrenme Uygulaması
      </footer>
    </div>
  );
}
