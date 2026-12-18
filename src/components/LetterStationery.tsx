import React from 'react';
import { ArrowRight, Award, MailOpen, Sparkles } from 'lucide-react';
import { LETTER_PARAGRAPHS } from '../data/storyContent';

interface LetterStationeryProps {
  isOpened: boolean;
  isStamped: boolean;
  onOpenLetter: () => void;
  onStampLetter: () => void;
  onContinue: () => void;
}

export const LetterStationery: React.FC<LetterStationeryProps> = ({
  isOpened,
  isStamped,
  onOpenLetter,
  onStampLetter,
  onContinue,
}) => {
  return (
    <section
      aria-labelledby="letter-heading"
      className="animate-memory-in mx-auto w-full max-w-3xl px-5 py-8 sm:px-8 sm:py-12"
    >
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.18em] text-[#765FA6]">
          Chapter 05 · Keepsake Letter
        </p>
        <h2
          id="letter-heading"
          className="mt-3 font-display text-3xl sm:text-5xl font-medium tracking-tight text-[#221F1D] text-balance"
        >
          A Letter for You
        </h2>
      </div>

      {!isOpened ? (
        <div className="mt-8 sm:mt-10">
          {/* Colorful Gift Envelope with Ribbon & Wax Seal */}
          <div className="relative mx-auto max-w-xl overflow-hidden rounded-2xl border border-[#DFD2C0] bg-gradient-to-br from-[#FFF9F2] via-[#F7EFE4] to-[#F3E9F3] p-8 sm:p-12 text-center shadow-[0_24px_50px_-20px_rgba(34,31,29,0.22)]">
            {/* Decorative ribbon stripe across top */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-[#C82829] via-[#A82D72] to-[#765FA6]"
            />

            {/* Wax seal emblem */}
            <div className="mx-auto mt-2 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#B32E36]/40 bg-gradient-to-br from-[#C82829] to-[#8E1D25] text-[#FAF7F2] shadow-md">
              <MailOpen className="h-6 w-6" aria-hidden="true" />
            </div>

            <p className="mt-6 text-xs uppercase tracking-[0.16em] text-[#635B54]">
              Sealed Especially For
            </p>
            <p className="mt-2 font-hand text-5xl text-[#221F1D]">
              Pari
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#5B534C]">
              Sealed by Yashiii — break the seal to unfold the letter written for you.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={onOpenLetter}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#8E1D25] via-[#A82D72] to-[#765FA6] px-8 py-3.5 text-sm font-medium tracking-wide text-white shadow-md transition-all duration-200 hover:brightness-105 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A82D72] whitespace-nowrap cursor-pointer"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Break Seal &amp; Open Letter</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="animate-note-unfold mt-8 sm:mt-10">
          <article className="ruled-stationery relative mx-auto max-w-2xl overflow-hidden rounded-sm border border-[#DDD4C4] px-6 py-8 sm:px-12 sm:py-12 shadow-[0_24px_50px_-20px_rgba(34,31,29,0.2)]">
            {/* Subtle colorful stationery header border */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#C82829] via-[#A82D72] to-[#527BB8]"
            />

            <div className="flex items-baseline justify-between border-b border-[#E6DEC8] pb-4 pt-1">
              <span className="font-hand text-3xl text-[#221F1D]">
                Dear Pari,
              </span>
              <span className="text-xs tracking-wide text-[#765FA6]">
                Best Friend Keepsake
              </span>
            </div>

            <div className="mt-6 space-y-5 text-[15px] sm:text-base leading-[1.85] text-[#2A2623]">
              {LETTER_PARAGRAPHS.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? 'first-letter:float-left first-letter:mr-2.5 first-letter:mt-1 first-letter:font-display first-letter:text-4xl first-letter:font-medium first-letter:leading-none first-letter:text-[#A82D72]'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-end justify-between gap-6 border-t border-[#E6DEC8] pt-6">
              <div>
                <p className="font-hand text-2xl sm:text-[26px] leading-snug text-[#221F1D]">
                  With lots of gratitude,
                </p>
                <p className="mt-1 font-hand text-3xl sm:text-4xl font-semibold text-[#A82D72]">
                  Yashiii
                </p>
              </div>

              {/* Interactive Keepsake Stamp */}
              <div>
                {!isStamped ? (
                  <button
                    type="button"
                    onClick={onStampLetter}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-dashed border-[#A82D72]/60 bg-[#FDF3F8] px-4 py-2 text-xs font-medium text-[#A82D72] transition-all hover:bg-[#FCE8F2] active:scale-95 whitespace-nowrap cursor-pointer"
                  >
                    <Award className="h-4 w-4" aria-hidden="true" />
                    <span>Stamp: Keep Forever</span>
                  </button>
                ) : (
                  <div className="animate-note-unfold inline-flex -rotate-3 items-center gap-2 rounded-lg border-2 border-[#A82D72] bg-[#FDF3F8]/90 px-3.5 py-2 text-xs font-semibold tracking-wider uppercase text-[#A82D72]">
                    <Award className="h-4 w-4" aria-hidden="true" />
                    <span>Kept in Heart · For Pari</span>
                  </div>
                )}
              </div>
            </div>
          </article>

          <div className="mt-9 flex justify-center">
            <button
              type="button"
              onClick={onContinue}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#8E1D25] via-[#A82D72] to-[#765FA6] px-8 py-3.5 text-sm font-medium tracking-wide text-white shadow-md transition-all duration-200 hover:brightness-105 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#765FA6] whitespace-nowrap cursor-pointer"
            >
              <span>One Last Thing</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
