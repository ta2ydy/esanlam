'use client';

import React from 'react';
import { motion } from 'motion/react';
import type { SceneId } from '@/lib/antonyms';

interface AntonymSceneProps {
  sceneId: SceneId;
  side: 'a' | 'b';
  className?: string;
}

export function AntonymScene({
  sceneId,
  side,
  className = '',
}: AntonymSceneProps) {
  const isA = side === 'a';

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center overflow-hidden select-none ${className}`}
    >
      {sceneId === 'size' && <SizeScene isA={isA} />}
      {sceneId === 'temperature' && <TemperatureScene isA={isA} />}
      {sceneId === 'timeOfDay' && <TimeOfDayScene isA={isA} />}
      {sceneId === 'speed' && <SpeedScene isA={isA} />}
      {sceneId === 'fullness' && <FullnessScene isA={isA} />}
      {sceneId === 'doorState' && <DoorStateScene isA={isA} />}
      {sceneId === 'weight' && <WeightScene isA={isA} />}
      {sceneId === 'emotion' && <EmotionScene isA={isA} />}
      {sceneId === 'vertical' && <VerticalScene isA={isA} />}
      {sceneId === 'light' && <LightScene isA={isA} />}
      {sceneId === 'length' && <LengthScene isA={isA} />}
      {sceneId === 'cleanliness' && <CleanlinessScene isA={isA} />}
    </div>
  );
}

/* 1. Büyük / Küçük */
function SizeScene({ isA }: { isA: boolean }) {
  return (
    <svg viewBox="0 0 240 160" className="w-full h-full max-w-[260px]">
      {/* Ground line */}
      <line
        x1="28"
        y1="136"
        x2="212"
        y2="136"
        stroke="#CBD5E1"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Reference flower on the side */}
      <g transform="translate(184, 102)">
        <line
          x1="0"
          y1="34"
          x2="0"
          y2="12"
          stroke="#22C55E"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="0" cy="8" r="6" fill="#FDE047" />
        <circle cx="-5" cy="8" r="4" fill="#FB7185" />
        <circle cx="5" cy="8" r="4" fill="#FB7185" />
        <circle cx="0" cy="3" r="4" fill="#FB7185" />
        <circle cx="0" cy="13" r="4" fill="#FB7185" />
        <circle cx="0" cy="8" r="3" fill="#FACC15" />
      </g>

      {/* Friendly bouncy blob character scaling dramatically */}
      <motion.g
        initial={false}
        animate={{
          scale: isA ? 1.15 : 0.42,
          y: isA ? 0 : 48,
          x: isA ? 0 : 12,
        }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        style={{ originX: '105px', originY: '134px' }}
      >
        {/* Shadow */}
        <ellipse cx="105" cy="134" rx="46" ry="7" fill="rgba(15,23,42,0.08)" />
        {/* Ears */}
        <circle cx="72" cy="52" r="13" fill={isA ? '#FB7185' : '#38BDF8'} />
        <circle cx="138" cy="52" r="13" fill={isA ? '#FB7185' : '#38BDF8'} />
        {/* Body */}
        <rect
          x="56"
          y="46"
          width="98"
          height="84"
          rx="44"
          fill={isA ? '#FF785A' : '#38BDF8'}
        />
        {/* Belly */}
        <ellipse
          cx="105"
          cy="103"
          rx="28"
          ry="20"
          fill={isA ? '#FFD1C7' : '#BAE6FD'}
        />
        {/* Eyes */}
        <circle cx="88" cy="76" r="8" fill="#FFFFFF" />
        <circle cx="122" cy="76" r="8" fill="#FFFFFF" />
        <circle cx="89" cy="76" r="4" fill="#1E293B" />
        <circle cx="123" cy="76" r="4" fill="#1E293B" />
        {/* Smile */}
        <path
          d="M 94 92 Q 105 102 116 92"
          fill="none"
          stroke="#1E293B"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </motion.g>
    </svg>
  );
}

/* 2. Sıcak / Soğuk */
function TemperatureScene({ isA }: { isA: boolean }) {
  return (
    <svg viewBox="0 0 240 160" className="w-full h-full max-w-[260px]">
      {isA ? (
        <motion.g
          key="hot"
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 250, damping: 20 }}
        >
          {/* Heat waves */}
          <path
            d="M 48 118 Q 56 108 48 98 Q 40 88 48 78"
            fill="none"
            stroke="#F97316"
            strokeWidth="3.5"
            strokeLinecap="round"
            style={{ animation: 'heatWave 1.8s ease-in-out infinite' }}
          />
          <path
            d="M 192 118 Q 200 108 192 98 Q 184 88 192 78"
            fill="none"
            stroke="#F97316"
            strokeWidth="3.5"
            strokeLinecap="round"
            style={{ animation: 'heatWave 1.8s ease-in-out 0.4s infinite' }}
          />
          {/* Sun rays */}
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '120px', originY: '78px' }}
          >
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1="120"
                y1="26"
                x2="120"
                y2="38"
                stroke="#F59E0B"
                strokeWidth="5"
                strokeLinecap="round"
                transform={`rotate(${deg} 120 78)`}
              />
            ))}
          </motion.g>
          {/* Sun core */}
          <circle cx="120" cy="78" r="32" fill="#FBBF24" />
          <circle cx="109" cy="74" r="3.5" fill="#78350F" />
          <circle cx="131" cy="74" r="3.5" fill="#78350F" />
          <path
            d="M 111 86 Q 120 94 129 86"
            fill="none"
            stroke="#78350F"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="102" cy="82" r="4" fill="#F97316" opacity="0.45" />
          <circle cx="138" cy="82" r="4" fill="#F97316" opacity="0.45" />
        </motion.g>
      ) : (
        <motion.g
          key="cold"
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 250, damping: 20 }}
        >
          {/* Drifting snow dots */}
          <circle
            cx="54"
            cy="46"
            r="4"
            fill="#BAE6FD"
            style={{ animation: 'floatSlow 2.2s ease-in-out infinite' }}
          />
          <circle
            cx="188"
            cy="52"
            r="5"
            fill="#7DD3FC"
            style={{ animation: 'floatSlow 2.6s ease-in-out 0.4s infinite' }}
          />
          <circle
            cx="66"
            cy="120"
            r="3.5"
            fill="#7DD3FC"
            style={{ animation: 'floatSlow 2s ease-in-out 0.8s infinite' }}
          />
          <circle
            cx="176"
            cy="118"
            r="4"
            fill="#BAE6FD"
            style={{ animation: 'floatSlow 2.4s ease-in-out 0.2s infinite' }}
          />

          {/* Shivering Ice Cube / Snowflake Character */}
          <g
            style={{
              animation: 'shiver 0.6s ease-in-out infinite',
              transformOrigin: '120px 80px',
            }}
          >
            <rect
              x="82"
              y="42"
              width="76"
              height="76"
              rx="18"
              fill="#38BDF8"
            />
            <rect
              x="88"
              y="48"
              width="64"
              height="64"
              rx="14"
              fill="#BAE6FD"
            />
            {/* Ice highlight */}
            <path
              d="M 96 58 L 114 58 M 96 58 L 96 72"
              stroke="#FFFFFF"
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.8"
            />
            {/* Shivering eyes */}
            <circle cx="107" cy="76" r="4" fill="#0C4A6E" />
            <circle cx="133" cy="76" r="4" fill="#0C4A6E" />
            {/* Wavy chilly mouth */}
            <path
              d="M 106 94 Q 113 90 120 94 Q 127 98 134 94"
              fill="none"
              stroke="#0C4A6E"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
        </motion.g>
      )}
    </svg>
  );
}

/* 3. Gündüz / Gece */
function TimeOfDayScene({ isA }: { isA: boolean }) {
  return (
    <svg viewBox="0 0 240 160" className="w-full h-full max-w-[260px]">
      {/* Rolling hills at bottom */}
      <path
        d="M 0 132 Q 65 108 130 128 Q 190 144 240 120 L 240 160 L 0 160 Z"
        fill={isA ? '#4ADE80' : '#1E3A5F'}
      />
      <path
        d="M 0 142 Q 95 122 180 140 Q 215 148 240 138 L 240 160 L 0 160 Z"
        fill={isA ? '#22C55E' : '#172554'}
      />

      {/* Sun vs Moon */}
      <motion.g
        initial={false}
        animate={{
          y: isA ? 0 : 75,
          opacity: isA ? 1 : 0,
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      >
        <circle cx="120" cy="60" r="26" fill="#FACC15" />
        <circle cx="120" cy="60" r="34" fill="#FDE047" opacity="0.3" />
      </motion.g>

      {/* Fluffy day clouds */}
      <motion.g
        initial={false}
        animate={{
          x: isA ? 0 : -40,
          opacity: isA ? 1 : 0,
        }}
        transition={{ duration: 0.4 }}
      >
        <g transform="translate(36, 44)">
          <circle cx="14" cy="14" r="12" fill="#FFFFFF" />
          <circle cx="28" cy="10" r="14" fill="#FFFFFF" />
          <circle cx="42" cy="15" r="11" fill="#FFFFFF" />
          <rect x="12" y="14" width="30" height="12" rx="6" fill="#FFFFFF" />
        </g>
        <g transform="translate(154, 62)">
          <circle cx="12" cy="12" r="10" fill="#FFFFFF" />
          <circle cx="24" cy="9" r="12" fill="#FFFFFF" />
          <circle cx="36" cy="13" r="9" fill="#FFFFFF" />
          <rect x="10" y="12" width="26" height="10" rx="5" fill="#FFFFFF" />
        </g>
      </motion.g>

      {/* Night Moon & Twinkling Stars */}
      <motion.g
        initial={false}
        animate={{
          y: isA ? -60 : 0,
          opacity: isA ? 0 : 1,
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      >
        {/* Crescent Moon */}
        <path
          d="M 134 36 A 26 26 0 1 0 134 86 A 20 20 0 1 1 134 36 Z"
          fill="#FEF08A"
        />
        {/* Stars */}
        {[
          { x: 48, y: 40, delay: '0s' },
          { x: 74, y: 74, delay: '0.4s' },
          { x: 184, y: 44, delay: '0.8s' },
          { x: 196, y: 84, delay: '0.2s' },
          { x: 158, y: 32, delay: '0.6s' },
        ].map((star, idx) => (
          <path
            key={idx}
            d={`M ${star.x} ${star.y - 7} L ${star.x + 2} ${star.y - 2} L ${star.x + 7} ${star.y} L ${star.x + 2} ${star.y + 2} L ${star.x} ${star.y + 7} L ${star.x - 2} ${star.y + 2} L ${star.x - 7} ${star.y} L ${star.x - 2} ${star.y - 2} Z`}
            fill="#FDE047"
            style={{
              animation: `twinkle 1.8s ease-in-out ${star.delay} infinite`,
              transformOrigin: `${star.x}px ${star.y}px`,
            }}
          />
        ))}
      </motion.g>
    </svg>
  );
}

/* 4. Hızlı / Yavaş */
function SpeedScene({ isA }: { isA: boolean }) {
  return (
    <svg viewBox="0 0 240 160" className="w-full h-full max-w-[260px]">
      {isA ? (
        <motion.g
          key="fast"
          initial={{ x: -35, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          {/* Speed streak lines */}
          <line
            x1="24"
            y1="62"
            x2="72"
            y2="62"
            stroke="#FDA4AF"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <line
            x1="14"
            y1="82"
            x2="66"
            y2="82"
            stroke="#FB7185"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <line
            x1="34"
            y1="102"
            x2="74"
            y2="102"
            stroke="#FDA4AF"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Rocket zooming */}
          <g
            style={{ animation: 'rocketZoom 1.2s ease-in-out infinite' }}
            transform="translate(76, 44)"
          >
            {/* Flame */}
            <path d="M 8 38 L -18 32 L -8 38 L -18 44 Z" fill="#F59E0B" />
            {/* Fins */}
            <path d="M 14 22 L 4 10 L 32 22 Z" fill="#E11D48" />
            <path d="M 14 54 L 4 66 L 32 54 Z" fill="#E11D48" />
            {/* Rocket body */}
            <path
              d="M 12 22 L 74 22 Q 108 38 74 54 L 12 54 Z"
              fill="#F43F5E"
            />
            <path d="M 74 22 Q 108 38 74 54 Z" fill="#FFF1F2" />
            {/* Window */}
            <circle cx="52" cy="38" r="10" fill="#BAE6FD" stroke="#FFFFFF" strokeWidth="3" />
          </g>
        </motion.g>
      ) : (
        <motion.g
          key="slow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {/* Path */}
          <line
            x1="28"
            y1="126"
            x2="212"
            y2="126"
            stroke="#A7F3D0"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* Cute slow turtle */}
          <g
            style={{ animation: 'turtleWalk 3.8s ease-in-out infinite' }}
            transform="translate(68, 62)"
          >
            {/* Legs */}
            <rect x="16" y="48" width="12" height="16" rx="6" fill="#34D399" />
            <rect x="52" y="48" width="12" height="16" rx="6" fill="#34D399" />
            {/* Head */}
            <path
              d="M 70 42 Q 94 42 94 28 Q 94 16 78 16 Q 66 16 66 32 Z"
              fill="#34D399"
            />
            <circle cx="83" cy="24" r="3" fill="#064E3B" />
            <path
              d="M 80 34 Q 86 37 90 33"
              fill="none"
              stroke="#064E3B"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Shell */}
            <path
              d="M 8 48 A 34 34 0 0 1 76 48 Z"
              fill="#059669"
            />
            <circle cx="32" cy="30" r="8" fill="#10B981" />
            <circle cx="52" cy="34" r="7" fill="#10B981" />
            <rect x="6" y="46" width="72" height="7" rx="3.5" fill="#FBBF24" />
          </g>
        </motion.g>
      )}
    </svg>
  );
}

/* 5. Dolu / Boş */
function FullnessScene({ isA }: { isA: boolean }) {
  return (
    <svg viewBox="0 0 240 160" className="w-full h-full max-w-[260px]">
      <defs>
        <clipPath id="glassClip">
          <path d="M 82 36 L 158 36 L 148 134 Q 146 140 138 140 L 102 140 Q 94 140 92 134 Z" />
        </clipPath>
      </defs>

      {/* Striped straw */}
      <motion.g
        initial={false}
        animate={{ opacity: isA ? 1 : 0.25, y: isA ? 0 : 8 }}
        transition={{ duration: 0.3 }}
      >
        <path
          d="M 134 14 L 148 14 L 122 126"
          fill="none"
          stroke="#FB7185"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.g>

      {/* Juice inside glass */}
      <g clipPath="url(#glassClip)">
        <motion.rect
          x="75"
          width="90"
          height="110"
          fill="#FB923C"
          initial={false}
          animate={{ y: isA ? 48 : 142 }}
          transition={{ type: 'spring', stiffness: 160, damping: 18 }}
        />
        {isA && (
          <>
            <ellipse cx="120" cy="48" rx="38" ry="5" fill="#FDBA74" />
            <circle
              cx="108"
              cy="92"
              r="4"
              fill="#FFEDD5"
              style={{ animation: 'floatSlow 2s ease-in-out infinite' }}
            />
            <circle
              cx="130"
              cy="76"
              r="3"
              fill="#FFEDD5"
              style={{ animation: 'floatSlow 2.4s ease-in-out 0.3s infinite' }}
            />
          </>
        )}
      </g>

      {/* Glass outline */}
      <path
        d="M 82 36 L 158 36 L 148 134 Q 146 140 138 140 L 102 140 Q 94 140 92 134 Z"
        fill="rgba(255,255,255,0.22)"
        stroke="#64748B"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Glass shine */}
      <line
        x1="95"
        y1="50"
        x2="101"
        y2="122"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

/* 6. Açık / Kapalı */
function DoorStateScene({ isA }: { isA: boolean }) {
  return (
    <svg viewBox="0 0 240 160" className="w-full h-full max-w-[260px]">
      {/* Treasure glow when open */}
      <motion.g
        initial={false}
        animate={{ opacity: isA ? 1 : 0, scale: isA ? 1 : 0.7 }}
        transition={{ duration: 0.3 }}
        style={{ originX: '120px', originY: '84px' }}
      >
        <circle cx="120" cy="76" r="48" fill="#FEF08A" opacity="0.65" />
        <circle cx="96" cy="84" r="10" fill="#FACC15" />
        <circle cx="116" cy="78" r="12" fill="#FBBF24" />
        <circle cx="136" cy="84" r="10" fill="#FACC15" />
        <path
          d="M 120 34 L 123 41 L 130 44 L 123 47 L 120 54 L 117 47 L 110 44 L 117 41 Z"
          fill="#F59E0B"
          style={{ animation: 'sparklePop 1.6s ease-in-out infinite', transformOrigin: '120px 44px' }}
        />
      </motion.g>

      {/* Chest base */}
      <rect
        x="68"
        y="84"
        width="104"
        height="52"
        rx="8"
        fill="#B45309"
      />
      <rect x="68" y="84" width="104" height="10" fill="#D97706" />
      <rect x="82" y="84" width="10" height="52" fill="#FBBF24" />
      <rect x="148" y="84" width="10" height="52" fill="#FBBF24" />

      {/* Hinged lid */}
      <motion.g
        initial={false}
        animate={{ rotate: isA ? -55 : 0 }}
        transition={{ type: 'spring', stiffness: 220, damping: 18 }}
        style={{ originX: '68px', originY: '84px' }}
      >
        <path
          d="M 68 84 L 68 60 Q 68 46 84 46 L 156 46 Q 172 46 172 60 L 172 84 Z"
          fill="#D97706"
        />
        <rect x="82" y="46" width="10" height="38" fill="#FBBF24" />
        <rect x="148" y="46" width="10" height="38" fill="#FBBF24" />
        {/* Brass lock */}
        <rect x="112" y="74" width="16" height="18" rx="4" fill="#FDE047" />
        <circle cx="120" cy="83" r="3" fill="#78350F" />
      </motion.g>
    </svg>
  );
}

/* 7. Ağır / Hafif */
function WeightScene({ isA }: { isA: boolean }) {
  return (
    <svg viewBox="0 0 240 160" className="w-full h-full max-w-[260px]">
      {/* Fulcrum triangle */}
      <polygon points="104,138 136,138 120,104" fill="#64748B" />

      {/* Seesaw plank */}
      <motion.g
        initial={false}
        animate={{ rotate: isA ? -13 : 13 }}
        transition={{ type: 'spring', stiffness: 210, damping: 16 }}
        style={{ originX: '120px', originY: '104px' }}
      >
        <rect
          x="32"
          y="96"
          width="176"
          height="12"
          rx="6"
          fill="#94A3B8"
        />
        {/* Left side: Heavy boulder */}
        <g transform="translate(38, 46)">
          <path
            d="M 8 50 Q 4 22 22 14 Q 44 6 56 26 Q 64 42 54 50 Z"
            fill="#475569"
          />
          <path
            d="M 16 26 Q 26 20 36 24"
            fill="none"
            stroke="#94A3B8"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>

        {/* Right side: Delicate feather */}
        <g transform="translate(154, 46)">
          <path
            d="M 10 46 Q 22 12 42 6 Q 36 28 24 44 Z"
            fill="#2DD4BF"
          />
          <path
            d="M 8 50 Q 24 28 40 8"
            fill="none"
            stroke="#0F766E"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>
      </motion.g>

      {/* Highlight ring around active side */}
      <motion.circle
        cx={isA ? 64 : 178}
        cy={isA ? 90 : 54}
        r="34"
        fill="none"
        stroke={isA ? '#475569' : '#14B8A6'}
        strokeWidth="2.5"
        strokeDasharray="6 5"
        initial={false}
        animate={{ opacity: 0.55 }}
      />
    </svg>
  );
}

/* 8. Mutlu / Üzgün */
function EmotionScene({ isA }: { isA: boolean }) {
  return (
    <svg viewBox="0 0 240 160" className="w-full h-full max-w-[260px]">
      <motion.g
        initial={false}
        animate={{ y: isA ? [0, -6, 0] : 4 }}
        transition={
          isA
            ? { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 0.4 }
        }
      >
        {/* Face circle */}
        <circle
          cx="120"
          cy="80"
          r="50"
          fill={isA ? '#FDE047' : '#93C5FD'}
          stroke={isA ? '#FACC15' : '#60A5FA'}
          strokeWidth="4"
        />
        {/* Cheeks */}
        <circle
          cx="90"
          cy="88"
          r="7"
          fill={isA ? '#FB7185' : '#60A5FA'}
          opacity={isA ? 0.5 : 0.3}
        />
        <circle
          cx="150"
          cy="88"
          r="7"
          fill={isA ? '#FB7185' : '#60A5FA'}
          opacity={isA ? 0.5 : 0.3}
        />

        {isA ? (
          <g>
            {/* Happy arched eyes */}
            <path
              d="M 94 72 Q 102 62 110 72"
              fill="none"
              stroke="#1E293B"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M 130 72 Q 138 62 146 72"
              fill="none"
              stroke="#1E293B"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            {/* Big happy smile */}
            <path
              d="M 96 90 Q 120 116 144 90 Z"
              fill="#F43F5E"
              stroke="#1E293B"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
          </g>
        ) : (
          <g>
            {/* Droopy eyebrows & sad eyes */}
            <path
              d="M 92 64 L 108 60"
              stroke="#1E293B"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M 148 64 L 132 60"
              stroke="#1E293B"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <circle cx="102" cy="74" r="4.5" fill="#1E293B" />
            <circle cx="138" cy="74" r="4.5" fill="#1E293B" />
            {/* Animated teardrop */}
            <path
              d="M 146 80 Q 152 90 146 95 Q 140 90 146 80 Z"
              fill="#0284C7"
              style={{ animation: 'tearDrop 1.7s ease-in infinite' }}
            />
            {/* Sad frown */}
            <path
              d="M 102 104 Q 120 90 138 104"
              fill="none"
              stroke="#1E293B"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </g>
        )}
      </motion.g>
    </svg>
  );
}

/* 9. Yukarı / Aşağı */
function VerticalScene({ isA }: { isA: boolean }) {
  return (
    <svg viewBox="0 0 240 160" className="w-full h-full max-w-[260px]">
      {/* Clouds at top */}
      <g transform="translate(26, 20)" opacity="0.85">
        <circle cx="14" cy="14" r="10" fill="#FFFFFF" />
        <circle cx="28" cy="12" r="12" fill="#FFFFFF" />
        <circle cx="40" cy="15" r="9" fill="#FFFFFF" />
      </g>
      <g transform="translate(162, 26)" opacity="0.85">
        <circle cx="12" cy="12" r="9" fill="#FFFFFF" />
        <circle cx="24" cy="10" r="11" fill="#FFFFFF" />
        <circle cx="34" cy="13" r="8" fill="#FFFFFF" />
      </g>

      {/* Green hill at bottom */}
      <path
        d="M 0 136 Q 120 116 240 136 L 240 160 L 0 160 Z"
        fill="#86EFAC"
      />

      {/* Direction arrow indicator */}
      <motion.g
        initial={false}
        animate={{ y: isA ? -4 : 4 }}
        transition={{ repeat: Infinity, repeatType: 'reverse', duration: 0.9 }}
      >
        {isA ? (
          <path
            d="M 188 76 L 188 46 M 178 56 L 188 46 L 198 56"
            fill="none"
            stroke="#EC4899"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="M 188 52 L 188 82 M 178 72 L 188 82 L 198 72"
            fill="none"
            stroke="#0EA5E9"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </motion.g>

      {/* Hot Air Balloon */}
      <motion.g
        initial={false}
        animate={{ y: isA ? -26 : 30 }}
        transition={{ type: 'spring', stiffness: 170, damping: 17 }}
      >
        {/* Ropes */}
        <line x1="110" y1="84" x2="112" y2="96" stroke="#78350F" strokeWidth="2" />
        <line x1="130" y1="84" x2="128" y2="96" stroke="#78350F" strokeWidth="2" />
        {/* Basket */}
        <rect x="109" y="96" width="22" height="14" rx="3" fill="#B45309" />
        {/* Balloon */}
        <path
          d="M 94 56 A 26 28 0 1 1 146 56 Q 142 78 130 84 L 110 84 Q 98 78 94 56 Z"
          fill="#EC4899"
        />
        <path
          d="M 110 29 Q 120 26 130 29 L 125 84 L 115 84 Z"
          fill="#FDE047"
        />
      </motion.g>
    </svg>
  );
}

/* 10. Aydınlık / Karanlık */
function LightScene({ isA }: { isA: boolean }) {
  return (
    <svg viewBox="0 0 240 160" className="w-full h-full max-w-[260px]">
      {/* Cord from top */}
      <line x1="120" y1="0" x2="120" y2="34" stroke="#64748B" strokeWidth="4" />

      {/* Warm glow rays when lit */}
      <motion.g
        initial={false}
        animate={{
          opacity: isA ? 1 : 0,
          scale: isA ? 1 : 0.6,
        }}
        transition={{ duration: 0.3 }}
        style={{ originX: '120px', originY: '76px' }}
      >
        <circle cx="120" cy="76" r="52" fill="#FEF08A" opacity="0.55" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <line
            key={deg}
            x1="120"
            y1="26"
            x2="120"
            y2="36"
            stroke="#F59E0B"
            strokeWidth="4"
            strokeLinecap="round"
            transform={`rotate(${deg} 120 76)`}
          />
        ))}
      </motion.g>

      {/* Stars when dark */}
      {!isA && (
        <g>
          <circle
            cx="54"
            cy="52"
            r="3"
            fill="#A5B4FC"
            style={{ animation: 'twinkle 1.6s ease-in-out infinite' }}
          />
          <circle
            cx="184"
            cy="64"
            r="3.5"
            fill="#A5B4FC"
            style={{ animation: 'twinkle 1.9s ease-in-out 0.4s infinite' }}
          />
          <circle
            cx="68"
            cy="112"
            r="2.5"
            fill="#818CF8"
            style={{ animation: 'twinkle 2.1s ease-in-out 0.8s infinite' }}
          />
        </g>
      )}

      {/* Lightbulb socket & glass */}
      <rect x="108" y="32" width="24" height="14" rx="4" fill="#64748B" />
      <path
        d="M 106 46 Q 90 58 94 78 Q 98 96 108 104 L 132 104 Q 142 96 146 78 Q 150 58 134 46 Z"
        fill={isA ? '#FDE047' : '#334155'}
        stroke={isA ? '#F59E0B' : '#475569'}
        strokeWidth="3.5"
      />
      {/* Filament */}
      <path
        d="M 112 88 L 112 72 Q 120 66 128 72 L 128 88"
        fill="none"
        stroke={isA ? '#EA580C' : '#64748B'}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* 11. Uzun / Kısa */
function LengthScene({ isA }: { isA: boolean }) {
  return (
    <svg viewBox="0 0 240 160" className="w-full h-full max-w-[260px]">
      {/* Ruler */}
      <rect x="28" y="106" width="184" height="22" rx="4" fill="#FDE68A" stroke="#F59E0B" strokeWidth="2.5" />
      {[42, 62, 82, 102, 122, 142, 162, 182, 200].map((x) => (
        <line
          key={x}
          x1={x}
          y1="106"
          x2={x}
          y2="115"
          stroke="#B45309"
          strokeWidth="2"
        />
      ))}

      {/* Pencil stretching or shrinking */}
      <motion.g
        initial={false}
        animate={{ scaleX: isA ? 1 : 0.44 }}
        transition={{ type: 'spring', stiffness: 220, damping: 18 }}
        style={{ originX: '34px', originY: '72px' }}
      >
        {/* Eraser */}
        <rect x="34" y="60" width="16" height="24" rx="4" fill="#FB7185" />
        <rect x="48" y="60" width="8" height="24" fill="#CBD5E1" />
        {/* Pencil body */}
        <rect
          x="56"
          y="60"
          width="118"
          height="24"
          fill={isA ? '#8B5CF6' : '#F97316'}
        />
        {/* Tip */}
        <polygon points="174,60 198,72 174,84" fill="#FED7AA" />
        <polygon points="190,68 198,72 190,76" fill="#1E293B" />
      </motion.g>
    </svg>
  );
}

/* 12. Temiz / Kirli */
function CleanlinessScene({ isA }: { isA: boolean }) {
  return (
    <svg viewBox="0 0 240 160" className="w-full h-full max-w-[260px]">
      {/* T-Shirt */}
      <path
        d="M 80 34 L 100 34 Q 120 48 140 34 L 160 34 L 184 56 L 168 74 L 154 64 L 154 130 L 86 130 L 86 64 L 72 74 L 56 56 Z"
        fill={isA ? '#38BDF8' : '#CBD5E1'}
        stroke={isA ? '#0284C7' : '#94A3B8'}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {isA ? (
        <g>
          {/* Soap bubbles & sparkles */}
          <circle
            cx="68"
            cy="104"
            r="8"
            fill="#E0F2FE"
            stroke="#7DD3FC"
            strokeWidth="2"
            style={{ animation: 'floatSlow 2s ease-in-out infinite' }}
          />
          <circle
            cx="174"
            cy="98"
            r="10"
            fill="#E0F2FE"
            stroke="#7DD3FC"
            strokeWidth="2"
            style={{ animation: 'floatSlow 2.4s ease-in-out 0.3s infinite' }}
          />
          <path
            d="M 120 68 L 123 76 L 131 79 L 123 82 L 120 90 L 117 82 L 109 79 L 117 76 Z"
            fill="#FEF08A"
            style={{ animation: 'sparklePop 1.5s ease-in-out infinite', transformOrigin: '120px 79px' }}
          />
        </g>
      ) : (
        <g>
          {/* Mud splatters */}
          <circle cx="108" cy="76" r="10" fill="#92400E" opacity="0.8" />
          <circle cx="134" cy="96" r="13" fill="#78350F" opacity="0.85" />
          <circle cx="104" cy="112" r="7" fill="#92400E" opacity="0.75" />
          <circle cx="140" cy="68" r="5" fill="#78350F" opacity="0.7" />
        </g>
      )}
    </svg>
  );
}

export function PlayfulLogo({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={`w-10 h-10 shrink-0 ${className}`}
      aria-hidden="true"
    >
      <rect x="4" y="4" width="40" height="40" rx="14" fill="#0EA5E9" />
      <circle cx="17" cy="20" r="8" fill="#FDE047" />
      <path
        d="M 33 20 A 8 8 0 1 0 33 34 A 6 6 0 1 1 33 20 Z"
        fill="#FFFFFF"
      />
      <path
        d="M 16 33 L 32 33 M 28 29 L 32 33 L 28 37"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
