'use client';

import React, { useMemo } from 'react';
import { motion } from 'motion/react';

interface ConfettiBurstProps {
  triggerKey: number;
}

const CONFETTI_COLORS = [
  '#0EA5E9',
  '#F59E0B',
  '#10B981',
  '#F43F5E',
  '#8B5CF6',
  '#EC4899',
];

export function ConfettiBurst({ triggerKey }: ConfettiBurstProps) {
  const pieces = useMemo(() => {
    return Array.from({ length: 24 }, (_, idx) => {
      const angle = (idx / 24) * Math.PI * 2 + (idx % 3) * 0.15;
      const distance = 90 + (idx % 5) * 32;
      return {
        id: `${triggerKey}-${idx}`,
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance - 40,
        rotate: (idx % 2 === 0 ? 1 : -1) * (180 + idx * 25),
        color: CONFETTI_COLORS[idx % CONFETTI_COLORS.length],
        size: 8 + (idx % 3) * 3,
      };
    });
  }, [triggerKey]);

  if (triggerKey === 0) return null;

  return (
    <div
      key={triggerKey}
      className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          initial={{ x: 0, y: 0, scale: 0.4, opacity: 1, rotate: 0 }}
          animate={{
            x: p.x,
            y: p.y + 80,
            scale: [0.6, 1.15, 0.8],
            opacity: [1, 1, 0],
            rotate: p.rotate,
          }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'absolute',
            width: p.size,
            height: p.size * 0.65,
            borderRadius: '3px',
            backgroundColor: p.color,
          }}
        />
      ))}
    </div>
  );
}
