import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

const POOKIE_JAR_NOTES = [
  {
    text: 'Certified 10/10 bestie energy — never change, Pari!',
    color: '#D64B8A',
    bg: '#FFF2F8',
  },
  {
    text: 'Official provider of good vibes & strawberry chocolates.',
    color: '#A82D72',
    bg: '#FDF3FA',
  },
  {
    text: 'One conversation with you = instant mood boost.',
    color: '#527BB8',
    bg: '#F0F6FD',
  },
  {
    text: 'Always rooting for you in everything you dream of doing.',
    color: '#765FA6',
    bg: '#F5F2FD',
  },
  {
    text: 'Reminder: You make ordinary days feel a lot lighter.',
    color: '#C82829',
    bg: '#FEF3F3',
  },
  {
    text: 'Forever grateful that Yashiii gets to call you best friend.',
    color: '#357350',
    bg: '#F1F9F4',
  },
  {
    text: 'No breaks from this friendship — KitKat rules do not apply here!',
    color: '#9E6A14',
    bg: '#FEF8EC',
  },
];

interface PookieJarProps {
  onPickNote?: () => void;
}

export const PookieJar: React.FC<PookieJarProps> = ({ onPickNote }) => {
  const [noteIndex, setNoteIndex] = useState<number>(0);
  const [hasPicked, setHasPicked] = useState<boolean>(false);
  const [isShaking, setIsShaking] = useState<boolean>(false);

  const pickSweetNote = () => {
    setIsShaking(true);
    window.setTimeout(() => setIsShaking(false), 380);
    setNoteIndex((prev) => (hasPicked ? (prev + 1) % POOKIE_JAR_NOTES.length : 0));
    setHasPicked(true);
    onPickNote?.();
  };

  const current = POOKIE_JAR_NOTES[noteIndex];

  return (
    <div className="mx-auto w-full max-w-xl rounded-2xl border border-[#ECCBD9] bg-gradient-to-br from-[#FFF9FC] via-[#FFFDF9] to-[#F6F1FC] p-5 sm:p-6 shadow-sm">
      <div className="flex flex-col items-center gap-5 sm:flex-row sm:text-left text-center">
        {/* Cute Illustrated Candy & Note Jar */}
        <button
          type="button"
          onClick={pickSweetNote}
          aria-label="Tap the Pookie Sweet Jar for a cute note"
          className={`group relative shrink-0 rounded-2xl p-2 transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D64B8A] cursor-pointer ${
            isShaking ? 'animate-jar-wiggle' : ''
          }`}
        >
          <svg width="92" height="106" viewBox="0 0 92 106" aria-hidden="true">
            {/* Ribbon tied around jar neck */}
            <rect x="26" y="10" width="40" height="11" rx="4" fill="#D4A373" stroke="#6E4A35" strokeWidth="1.8" />
            <path d="M 24 22 L 68 22" stroke="#D64B8A" strokeWidth="5" strokeLinecap="round" />
            <circle cx="46" cy="23" r="4" fill="#F48FB1" stroke="#82224E" strokeWidth="1.4" />

            {/* Glass jar body */}
            <rect
              x="16"
              y="24"
              width="60"
              height="74"
              rx="18"
              fill="#FFFFFF"
              fillOpacity="0.85"
              stroke="#C9B8C2"
              strokeWidth="2.2"
            />
            {/* Glass shine */}
            <path d="M 24 36 L 24 82" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.9" />

            {/* Cute colorful chits & candies inside jar */}
            <rect x="25" y="64" width="18" height="12" rx="3" transform="rotate(-14 34 70)" fill="#F9C6DC" stroke="#D64B8A" strokeWidth="1.2" />
            <rect x="46" y="66" width="18" height="12" rx="3" transform="rotate(12 55 72)" fill="#D8CEF8" stroke="#765FA6" strokeWidth="1.2" />
            <rect x="33" y="48" width="18" height="12" rx="3" transform="rotate(8 42 54)" fill="#CBE1FA" stroke="#527BB8" strokeWidth="1.2" />
            <circle cx="56" cy="49" r="7" fill="#FDE1B2" stroke="#D99B26" strokeWidth="1.2" />
            <path
              d="M 46 86 C 41 82, 38 78, 38 75 C 38 72.5, 40 71, 42.5 71 C 44 71, 45.3 72, 46 73.5 C 46.7 72, 48 71, 49.5 71 C 52 71, 54 72.5, 54 75 C 54 78, 51 82, 46 86 Z"
              fill="#E5536B"
            />
          </svg>
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-center sm:justify-start gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D64B8A]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>The Pookie Sweet Jar</span>
          </div>

          {hasPicked ? (
            <div
              key={noteIndex}
              className="animate-note-unfold mt-2.5 rounded-xl border px-4 py-3"
              style={{
                backgroundColor: current.bg,
                borderColor: `${current.color}40`,
              }}
            >
              <p
                className="font-hand text-2xl leading-snug"
                style={{ color: current.color }}
              >
                {current.text}
              </p>
            </div>
          ) : (
            <p className="mt-2 text-sm leading-relaxed text-[#5C534C]">
              Filled with cute little reminders from Yashiii. Tap the jar to pull out a sweet chit!
            </p>
          )}

          <div className="mt-3">
            <button
              type="button"
              onClick={pickSweetNote}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#FCE7F0] px-4 py-2 text-xs font-semibold text-[#A82D72] transition-colors hover:bg-[#F9D5E5] active:scale-95 cursor-pointer whitespace-nowrap"
            >
              <span>{hasPicked ? 'Pick Another Sweet Note' : 'Tap to Pull a Sweet Note'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
