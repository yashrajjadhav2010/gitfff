import React, { useState } from 'react';
import { BookOpen, Check, Download, Heart, RotateCcw, Sparkles } from 'lucide-react';
import { downloadKeepsakeCard } from '../utils/keepsakeCard';
import { PookieBearSticker } from './PookieDoodles';
import { PookieJar } from './PookieJar';

interface FinaleGiftScreenProps {
  discoveredCount: number;
  openedNotesCount: number;
  highlightedCount: number;
  hugsSent: number;
  isStamped: boolean;
  onSendHug: () => void;
  onJarPick: () => void;
  onRevisitDiary: () => void;
  onRestart: () => void;
}

export const FinaleGiftScreen: React.FC<FinaleGiftScreenProps> = ({
  discoveredCount,
  openedNotesCount,
  highlightedCount,
  hugsSent,
  isStamped,
  onSendHug,
  onJarPick,
  onRevisitDiary,
  onRestart,
}) => {
  const [savedCard, setSavedCard] = useState(false);

  const handleSaveCard = () => {
    downloadKeepsakeCard();
    setSavedCard(true);
    onSendHug();
  };

  return (
    <section
      aria-labelledby="last-thing-heading"
      className="animate-memory-in mx-auto flex w-full max-w-3xl flex-col items-center justify-center px-5 py-10 text-center sm:px-8 sm:py-14"
    >
      <div className="mb-3">
        <PookieBearSticker className="mx-auto h-20 w-20 drop-shadow-xs" />
      </div>

      <p className="text-xs uppercase tracking-[0.2em] text-[#A82D72]">
        Chapter 06 · One Last Thing
      </p>

      <h2
        id="last-thing-heading"
        className="mt-4 font-display text-3xl sm:text-5xl font-medium leading-[1.18] tracking-tight text-[#221F1D] text-balance"
      >
        Pari, never underestimate the difference you make in someone&apos;s life.
      </h2>

      <p className="mt-6 font-hand text-4xl sm:text-5xl text-[#A82D72]">
        Thank you for being you.
      </p>

      <div
        className="my-7 h-[2px] w-24 rounded-full bg-gradient-to-r from-[#C82829] via-[#A82D72] to-[#527BB8]"
        aria-hidden="true"
      />

      <p className="max-w-lg font-display text-xl sm:text-2xl italic leading-relaxed text-[#4C453F] text-balance">
        Some memories are kept in diaries. Some people are kept in the heart.
      </p>

      {/* Interactive Pookie Hug & Keepsake Save Actions */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onSendHug}
          className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#C82829] via-[#D64B8A] to-[#765FA6] px-7 py-3.5 text-sm font-medium tracking-wide text-white shadow-md transition-all duration-200 hover:brightness-105 active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D64B8A] whitespace-nowrap cursor-pointer"
        >
          <Heart className="h-4 w-4" fill="#FFFFFF" aria-hidden="true" />
          <span>Send Yashiii a Hug{hugsSent > 0 ? ` (${hugsSent})` : ''}</span>
        </button>

        <button
          type="button"
          onClick={handleSaveCard}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#ECCBD9] bg-[#FFF9FC] px-6 py-3.5 text-sm font-medium tracking-wide text-[#A82D72] shadow-xs transition-all duration-200 hover:bg-[#FCE7F0] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A82D72] whitespace-nowrap cursor-pointer"
        >
          {savedCard ? (
            <Check className="h-4 w-4 text-[#357350]" aria-hidden="true" />
          ) : (
            <Download className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{savedCard ? 'Keepsake Saved' : 'Save Keepsake Card'}</span>
        </button>
      </div>

      {/* Interactive Pookie Sweet Jar */}
      <div className="mt-9 w-full">
        <PookieJar onPickNote={onJarPick} />
      </div>

      {/* Gift Capsule Summary */}
      <div className="mt-8 w-full max-w-xl rounded-2xl border border-[#DFD4C4] bg-[#FFFDF9] p-5 sm:p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 uppercase tracking-[0.16em] text-[#635B54]">
            <Sparkles className="h-3.5 w-3.5 text-[#D64B8A]" aria-hidden="true" />
            Your Gift Capsule
          </span>
          <span className="font-hand text-xl text-[#A82D72]">
            From Yashiii · With gratitude
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl bg-[#FDF3F8] p-3">
            <p className="font-display text-2xl font-semibold text-[#A82D72] tabular-nums">
              {discoveredCount}/6
            </p>
            <p className="mt-0.5 text-[11px] text-[#5C534C]">Diary Memories</p>
          </div>
          <div className="rounded-xl bg-[#F4F2FC] p-3">
            <p className="font-display text-2xl font-semibold text-[#765FA6] tabular-nums">
              {openedNotesCount}/7
            </p>
            <p className="mt-0.5 text-[11px] text-[#5C534C]">Notes Unfolded</p>
          </div>
          <div className="rounded-xl bg-[#F1F6FC] p-3">
            <p className="font-display text-2xl font-semibold text-[#527BB8] tabular-nums">
              {highlightedCount}
            </p>
            <p className="mt-0.5 text-[11px] text-[#5C534C]">Lines Starred</p>
          </div>
          <div className="rounded-xl bg-[#FEF7EE] p-3">
            <p className="flex items-center justify-center font-display text-2xl font-semibold text-[#C82829]">
              <Heart className="h-6 w-6" fill={isStamped ? '#C82829' : 'none'} aria-hidden="true" />
            </p>
            <p className="mt-0.5 text-[11px] text-[#5C534C]">
              {isStamped ? 'Pookie Sealed' : 'Letter Read'}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation links to revisit */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={onRevisitDiary}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#D8CFC0] bg-[#FFFDF9] px-5 py-2.5 text-xs font-medium tracking-wide text-[#221F1D] transition-colors hover:border-[#A82D72] hover:text-[#A82D72] whitespace-nowrap cursor-pointer"
        >
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Revisit Digital Diary</span>
        </button>
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-medium tracking-wide text-[#635B54] transition-colors hover:text-[#221F1D] whitespace-nowrap cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Unwrap Gift Again</span>
        </button>
      </div>
    </section>
  );
};
