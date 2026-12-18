import React, { useState } from 'react';
import { ArrowRight, MailOpen } from 'lucide-react';
import { LETTER_PARAGRAPHS } from '../data/storyContent';

interface LetterStationeryProps {
  onContinue: () => void;
}

export const LetterStationery: React.FC<LetterStationeryProps> = ({ onContinue }) => {
  const [isOpened, setIsOpened] = useState(false);

  return (
    <section
      aria-labelledby="letter-heading"
      className="animate-memory-in mx-auto w-full max-w-3xl px-5 py-8 sm:px-8 sm:py-12"
    >
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.18em] text-[#635B54]">
          Chapter 05 · A Personal Letter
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
          <div className="mx-auto max-w-xl border border-[#DDD4C4] bg-[#F4EFE6] p-8 sm:p-12 text-center shadow-[0_20px_45px_-20px_rgba(34,31,29,0.2)]">
            <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#D4C9B6] bg-[#FAF7F2] text-[#7D293B]">
              <MailOpen className="h-5 w-5" aria-hidden="true" />
            </div>

            <p className="mt-6 text-xs uppercase tracking-[0.16em] text-[#635B54]">
              Addressed to
            </p>
            <p className="mt-2 font-hand text-4xl sm:text-5xl text-[#221F1D]">
              Pari
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#635B54]">
              Written on quiet paper, meant to be kept for a long time.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => setIsOpened(true)}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#7D293B] px-7 py-3 text-sm font-medium tracking-wide text-[#FAF7F2] transition-all duration-200 hover:bg-[#66202F] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D293B] whitespace-nowrap cursor-pointer"
              >
                <span>Open the Letter</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="animate-note-unfold mt-8 sm:mt-10">
          <article className="ruled-stationery relative mx-auto max-w-2xl border border-[#DDD4C4] px-6 py-8 sm:px-12 sm:py-12 shadow-[0_24px_50px_-20px_rgba(34,31,29,0.18)]">
            <div className="flex items-baseline justify-between border-b border-[#E6DEC8] pb-4">
              <span className="font-hand text-2xl sm:text-3xl text-[#221F1D]">
                Dear Pari,
              </span>
              <span className="text-xs tracking-wide text-[#635B54]">
                For keeps
              </span>
            </div>

            <div className="mt-6 space-y-5 text-[15px] sm:text-base leading-[1.85] text-[#2A2623]">
              {LETTER_PARAGRAPHS.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? 'first-letter:float-left first-letter:mr-2.5 first-letter:mt-1 first-letter:font-display first-letter:text-4xl first-letter:font-medium first-letter:leading-none first-letter:text-[#7D293B]'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 border-t border-[#E6DEC8] pt-6">
              <p className="font-hand text-2xl sm:text-[26px] leading-snug text-[#221F1D]">
                With lots of gratitude,
              </p>
              <p className="mt-1 font-hand text-3xl sm:text-4xl font-semibold text-[#7D293B]">
                Yashraj
              </p>
            </div>
          </article>

          <div className="mt-9 flex justify-center">
            <button
              type="button"
              onClick={onContinue}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#7D293B] px-7 py-3 text-sm font-medium tracking-wide text-[#FAF7F2] shadow-sm transition-all duration-200 hover:bg-[#66202F] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D293B] whitespace-nowrap cursor-pointer"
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
