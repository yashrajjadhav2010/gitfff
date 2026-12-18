import React from 'react';
import { ArrowRight, Bookmark, Star } from 'lucide-react';
import { STORY_PARAGRAPHS } from '../data/storyContent';
import { PookieRibbonBow } from './PookieDoodles';

interface DiaryStoryEntryProps {
  highlightedIndices: number[];
  onToggleHighlight: (index: number) => void;
  onContinue: () => void;
}

export const DiaryStoryEntry: React.FC<DiaryStoryEntryProps> = ({
  highlightedIndices,
  onToggleHighlight,
  onContinue,
}) => {
  return (
    <section
      aria-labelledby="things-heading"
      className="animate-memory-in mx-auto w-full max-w-3xl px-5 py-8 sm:px-8 sm:py-12"
    >
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.18em] text-[#527BB8]">
          Chapter 04 · Personal Journal
        </p>
        <h2
          id="things-heading"
          className="mt-3 font-display text-3xl sm:text-5xl font-medium tracking-tight text-[#221F1D] text-balance"
        >
          Things I Want You to Know
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-[#635B54]">
          Tap any paragraph to star &amp; bookmark a line you want to keep close.
        </p>
      </div>

      {/* Scrapbook Ruled Journal Spread with colorful corner washi tapes */}
      <article className="ruled-stationery relative mx-auto mt-8 max-w-2xl rounded-sm border border-[#DDD4C4] px-6 py-9 sm:mt-10 sm:px-12 sm:py-12 shadow-[0_22px_48px_-20px_rgba(34,31,29,0.2)]">
        {/* Top-left & top-right washi tape strips */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-3 -top-2 h-6 w-20 -rotate-[22deg] bg-[#527BB8]/35 backdrop-blur-[1px]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-3 -top-2 h-6 w-20 rotate-[20deg] bg-[#A82D72]/30 backdrop-blur-[1px]"
        />
        <div className="pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2">
          <PookieRibbonBow className="h-9 w-16 drop-shadow-xs" />
        </div>

        <div className="space-y-4 text-[16px] sm:text-[17px] leading-[1.85] text-[#2A2623]">
          {STORY_PARAGRAPHS.map((paragraph, index) => {
            const isStarred = highlightedIndices.includes(index);
            const isLast = index === STORY_PARAGRAPHS.length - 1;

            return (
              <button
                key={index}
                type="button"
                onClick={() => onToggleHighlight(index)}
                aria-pressed={isStarred}
                style={{ animationDelay: `${index * 80}ms` }}
                className={`animate-memory-in group relative block w-full rounded-lg px-3.5 py-2.5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#527BB8] cursor-pointer ${
                  isStarred
                    ? 'bg-[#FFF5D6]/85 ring-1 ring-[#E09F3E]/55'
                    : 'hover:bg-[#F3ECE0]/60'
                }`}
              >
                <span className="flex items-start justify-between gap-3">
                  <span
                    className={
                      isLast
                        ? 'font-hand text-3xl sm:text-[32px] leading-snug text-[#A82D72]'
                        : ''
                    }
                  >
                    {paragraph}
                  </span>
                  <span
                    className={`mt-1 shrink-0 transition-opacity ${
                      isStarred ? 'opacity-100 text-[#D98B1E]' : 'opacity-30 group-hover:opacity-75 text-[#635B54]'
                    }`}
                    aria-hidden="true"
                  >
                    <Star className="h-4 w-4" fill={isStarred ? '#E09F3E' : 'none'} />
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Bottom mini scrapbook keepsake ribbon */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6DEC8] pt-5 text-xs text-[#635B54]">
          <span className="inline-flex items-center gap-1.5">
            <Bookmark className="h-3.5 w-3.5 text-[#765FA6]" aria-hidden="true" />
            <span>
              {highlightedIndices.length === 0
                ? 'Tap a line above to save it'
                : `${highlightedIndices.length} line${highlightedIndices.length > 1 ? 's' : ''} starred`}
            </span>
          </span>
          <span className="font-hand text-xl text-[#527BB8]">
            Moments that stay with me
          </span>
        </div>
      </article>

      <div className="mt-9 flex justify-center">
        <button
          type="button"
          onClick={onContinue}
          className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#8E1D25] via-[#A82D72] to-[#765FA6] px-8 py-3.5 text-sm font-medium tracking-wide text-white shadow-md transition-all duration-200 hover:brightness-105 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#765FA6] whitespace-nowrap cursor-pointer"
        >
          <span>Open Your Letter</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};
