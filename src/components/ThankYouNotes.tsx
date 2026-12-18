import React, { useState } from 'react';
import { ArrowRight, Check, Heart, Sparkles } from 'lucide-react';
import { THANK_YOU_NOTES } from '../data/storyContent';
import { PookieJar } from './PookieJar';

interface ThankYouNotesProps {
  openedIds: number[];
  onOpenNote: (id: number) => void;
  onOpenAll: () => void;
  onJarPick?: () => void;
  onContinue: () => void;
}

export const ThankYouNotes: React.FC<ThankYouNotesProps> = ({
  openedIds,
  onOpenNote,
  onOpenAll,
  onJarPick,
  onContinue,
}) => {
  const [lovedIds, setLovedIds] = useState<number[]>([]);

  const toggleLove = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setLovedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allOpened = openedIds.length === THANK_YOU_NOTES.length;

  return (
    <section
      aria-labelledby="thank-you-heading"
      className="animate-memory-in mx-auto w-full max-w-4xl px-5 py-8 sm:px-8 sm:py-12"
    >
      <div className="mx-auto max-w-xl text-center">
        <p className="text-xs uppercase tracking-[0.18em] text-[#A82D72]">
          Chapter 03 · Handwritten Notes
        </p>
        <h2
          id="thank-you-heading"
          className="mt-3 font-display text-3xl sm:text-5xl font-medium tracking-tight text-[#221F1D] text-balance"
        >
          A Little Thank You
        </h2>
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5C534C]">
          Seven colourful keepsake notes tucked inside the diary. Tap any note to unfold it.
        </p>

        {/* Visual colorful progress bar */}
        <div className="mx-auto mt-5 max-w-xs">
          <div className="flex items-center justify-between text-xs text-[#635B54] tabular-nums">
            <span>
              {openedIds.length} of {THANK_YOU_NOTES.length} unfolded
            </span>
            {!allOpened ? (
              <button
                type="button"
                onClick={onOpenAll}
                className="min-h-[36px] px-2 font-medium text-[#A82D72] underline decoration-[#A82D72]/35 underline-offset-4 hover:decoration-[#A82D72] cursor-pointer"
              >
                Unfold all
              </button>
            ) : (
              <span className="inline-flex items-center gap-1 font-medium text-[#357350]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                All opened
              </span>
            )}
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#EAE2D4]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#A82D72] via-[#765FA6] to-[#527BB8] transition-all duration-500"
              style={{ width: `${(openedIds.length / THANK_YOU_NOTES.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-7">
        {THANK_YOU_NOTES.map((note, idx) => {
          const isOpen = openedIds.includes(note.id);
          const isLoved = lovedIds.includes(note.id);
          const isLastOdd = idx === THANK_YOU_NOTES.length - 1;

          return (
            <div
              key={note.id}
              onClick={() => onOpenNote(note.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenNote(note.id);
                }
              }}
              role="button"
              tabIndex={0}
              aria-expanded={isOpen}
              style={{
                backgroundColor: isOpen ? note.cardBg : '#F6F0E6',
                borderColor: isOpen ? note.cardBorder : '#DDD3C2',
              }}
              className={`group relative flex min-h-[142px] w-full flex-col justify-between rounded-xl border p-6 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A82D72] cursor-pointer ${
                isLastOdd ? 'sm:col-span-2 sm:mx-auto sm:max-w-[calc(50%-0.875rem)]' : ''
              } ${note.tiltClass} ${
                isOpen
                  ? 'shadow-[0_14px_30px_-14px_rgba(34,31,29,0.16)]'
                  : 'hover:-translate-y-1 hover:shadow-md'
              }`}
            >
              {/* Washi tape decorative strip centered at the top edge */}
              <span
                aria-hidden="true"
                style={{ backgroundColor: note.tapeColor }}
                className="pointer-events-none absolute -top-2.5 left-1/2 h-5 w-20 -translate-x-1/2 -rotate-1 rounded-[2px] backdrop-blur-[1px]"
              />

              <div className="flex items-center justify-between gap-3">
                <span
                  className="text-[11px] font-medium uppercase tracking-[0.16em] tabular-nums"
                  style={{ color: note.accentColor }}
                >
                  {note.label}
                </span>

                {isOpen ? (
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-flex items-center gap-1 text-[11px] font-medium"
                      style={{ color: note.accentColor }}
                    >
                      <Check className="h-3 w-3" aria-hidden="true" />
                      Opened
                    </span>
                    <button
                      type="button"
                      onClick={(e) => toggleLove(e, note.id)}
                      aria-label={isLoved ? 'Remove favourite mark' : 'Mark note as favourite'}
                      aria-pressed={isLoved}
                      className="flex min-h-[36px] min-w-[36px] items-center justify-center rounded-full transition-transform active:scale-90 cursor-pointer"
                      style={{
                        color: isLoved ? '#C82829' : '#7C7268',
                        backgroundColor: isLoved ? 'rgba(200, 40, 41, 0.1)' : 'transparent',
                      }}
                    >
                      <Heart
                        className="h-4 w-4"
                        fill={isLoved ? '#C82829' : 'none'}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                ) : (
                  <span className="text-[11px] font-medium tracking-wide text-[#635B54] transition-colors group-hover:text-[#A82D72]">
                    Tap to unfold
                  </span>
                )}
              </div>

              {isOpen ? (
                <p className="animate-note-unfold mt-4 font-hand text-[27px] sm:text-[29px] leading-[1.25] text-[#221F1D]">
                  {note.message}
                </p>
              ) : (
                <div className="mt-5 flex items-center justify-between border-t border-dashed border-[#D6CBB9] pt-3">
                  <span className="font-display text-lg italic text-[#5B534C]">
                    A folded appreciation slip
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-10">
        <PookieJar onPickNote={onJarPick} />
      </div>

      <div className="mt-9 flex flex-col items-center gap-3 text-center">
        <button
          type="button"
          onClick={onContinue}
          className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#8E1D25] via-[#A82D72] to-[#765FA6] px-8 py-3.5 text-sm font-medium tracking-wide text-white shadow-md transition-all duration-200 hover:brightness-105 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A82D72] whitespace-nowrap cursor-pointer"
        >
          <span>Continue to Diary Entry</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};
