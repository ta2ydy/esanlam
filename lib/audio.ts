'use client';

let sharedAudioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioContext) {
    sharedAudioContext = new AudioCtx();
  }
  if (sharedAudioContext.state === 'suspended') {
    sharedAudioContext.resume().catch(() => {});
  }
  return sharedAudioContext;
}

export function playTone(
  frequencies: number[],
  duration = 0.12,
  type: OscillatorType = 'sine',
  volume = 0.12,
  enabled = true
) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  frequencies.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now + idx * (duration * 0.8));

    gain.gain.setValueAtTime(0.001, now + idx * (duration * 0.8));
    gain.gain.exponentialRampToValueAtTime(
      volume,
      now + idx * (duration * 0.8) + 0.02
    );
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      now + idx * (duration * 0.8) + duration
    );

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now + idx * (duration * 0.8));
    osc.stop(now + idx * (duration * 0.8) + duration + 0.02);
  });
}

export function playFlipSound(enabled = true) {
  playTone([440, 587.33], 0.09, 'triangle', 0.08, enabled);
}

export function playCorrectSound(enabled = true) {
  playTone([523.25, 659.25, 783.99], 0.13, 'triangle', 0.12, enabled);
}

export function playWrongSound(enabled = true) {
  playTone([260, 210], 0.14, 'sine', 0.1, enabled);
}

export function playVictorySound(enabled = true) {
  playTone([523.25, 659.25, 783.99, 1046.5], 0.16, 'triangle', 0.13, enabled);
}

export function speakTurkish(
  text: string,
  onStart?: () => void,
  onEnd?: () => void
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd?.();
    return false;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'tr-TR';
    utterance.rate = 0.92;
    utterance.pitch = 1.05;

    const voices = window.speechSynthesis.getVoices();
    const turkishVoice = voices.find((v) =>
      v.lang.toLowerCase().startsWith('tr')
    );
    if (turkishVoice) {
      utterance.voice = turkishVoice;
    }

    utterance.onstart = () => onStart?.();
    utterance.onend = () => onEnd?.();
    utterance.onerror = () => onEnd?.();

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    onEnd?.();
    return false;
  }
}
