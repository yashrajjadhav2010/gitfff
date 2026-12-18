import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { THANK_YOU_NOTES } from '../data/storyContent';

interface ThankYouNotesProps {
  onContinue: () => void;
}

export const ThankYouNotes: React.FC<ThankYouNotesProps> = ({ onContinue }) => {
  const [openedIds, setOpenedIds] = useState<number[]>([]);

  const toggleNote = (id: number) => {
    setOpenedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const openAll = () => {
    setOpenedIds(THANK_YOU_NOTES.map((note) => note.id));
  };

  const allOpened = openedIds.length === THANK_YOU_NOTES.length;

  return (
    <section
      aria-labelledby="thank-you-heading"
      className="animate-memory-in mx-auto w-full max-w-4xl px-5 py-8 sm:px-8 sm:py-12"
    >
      <div className="mx-auto max-w-xl text-center">
        <p className="text-xs uppercase tracking-[0.18em] text-[#635B54]">
          Chapter 03 · Little Notes
        </p>
        <h2
          id="thank-you-heading"
          className="mt-3 font-display text-3xl sm:text-5xl font-medium tracking-tight text-[#221F1D] text-balance"
        >
          A Little Thank You
        </h2>
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#635B54]">
          Each note holds something I wanted to tell you. Tap a card to unfold it.
        </p>

        <div className="mt-5 flex items-center justify-center gap-4 text-xs text-[#635B54] tabular-nums">
          <span>
            {openedIds.length} of {THANK_YOU_NOTES.length} opened
          </span>
          {!allOpened && (
            <>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={openAll}
                className="min-h-[40px] px-2 font-medium text-[#7D293B] underline decoration-[#7D293B]/35 underline-offset-4 transition-colors hover:decoration-[#7D293B] cursor-pointer"
              >
                Open all notes
              </button>
            </>
          )}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5">
        {THANK_YOU_NOTES.map((note, idx) => {
          const isOpen = openedIds.includes(note.id);
          const isLastOdd = idx === THANK_YOU_NOTES.length - 1;

          return (
            <button
              key={note.id}
              type="button"
              onClick={() => toggleNote(note.id)}
              aria-expanded={isOpen}
              className={`group relative flex min-h-[124px] w-full flex-col justify-between border text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D293B] cursor-pointer ${
                isLastOdd ? 'sm:col-span-2 sm:mx-auto sm:max-w-[calc(50%-0.625rem)]' : ''
              } ${note.tiltClass} ${
                isOpen
                  ? 'border-[#D8CFC0] bg-[#FFFDF9] p-6 shadow-[0_14px_30px_-14px_rgba(34,31,29,0.14)]'
                  : 'border-[#E1D8C8] bg-[#F3EDE2] p-6 hover:-translate-y-0.5 hover:border-[#C9BCAE] hover:bg-[#F7F2E9]'
              }`}
            >
              {/* Subtle folded corner indicator when closed */}
              {!isOpen && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 top-0 h-5 w-5 border-b border-l border-[#D8CFC0] bg-[#FAF7F2]"
                />
              )}

              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#635B54] tabular-nums">
                  {note.label}
                </span>
                {isOpen ? (
                  <span className="inline-flex items-center gap-1 text-[11px] tracking-wide text-[#7D293B]">
                    <Check className="h-3 w-3" aria-hidden="true" />
                    Opened
                  </span>
                ) : (
                  <span className="text-[11px] tracking-wide text-[#635B54] transition-colors group-hover:text-[#7D293B]">
                    Tap to open
                  </span>
                )}
              </div>

              {isOpen ? (
                <p className="animate-note-unfold mt-4 font-hand text-[26px] sm:text-[28px] leading-[1.25] text-[#221F1D]">
                  {note.message}
                </p>
              ) : (
                <div className="mt-5 flex items-center justify-between border-t border-dashed border-[#D6CBB9] pt-3">
                  <span className="font-display text-lg italic text-[#5B534C]">
                    A folded keepsake note
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-10 flex flex-col items-center gap-3 text-center">
        <button
          type="button"
          onClick={onContinue}
          className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#7D293B] px-7 py-3 text-sm font-medium tracking-wide text-[#FAF7F2] shadow-sm transition-all duration-200 hover:bg-[#66202F] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D293B] whitespace-nowrap cursor-pointer"
        >
          <span>Continue</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
        {!allOpened && (
          <p className="text-xs text-[#635B54]">
            You can open the remaining notes now or continue whenever you are ready.
          </p>
        )}
      </div>
    </section>
  );
};
