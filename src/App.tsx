import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Gift, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { CelebrationBurst, CelebrationCanvas } from './components/CelebrationCanvas';
import { DiaryStoryEntry } from './components/DiaryStoryEntry';
import { DIARY_MEMORIES, DigitalDiaryPage } from './components/DigitalDiaryPage';
import { FinaleGiftScreen } from './components/FinaleGiftScreen';
import { LetterStationery } from './components/LetterStationery';
import { ThankYouNotes } from './components/ThankYouNotes';
import { CHAPTERS, THANK_YOU_NOTES } from './data/storyContent';
import { ambientMusic } from './utils/ambientMusic';

export default function App() {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [maxUnlockedStep, setMaxUnlockedStep] = useState<number>(1);
  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(false);

  // Interactive keepsake states across the gift
  const [discoveredDiaryIds, setDiscoveredDiaryIds] = useState<string[]>([]);
  const [selectedDiaryMemoryId, setSelectedDiaryMemoryId] = useState<string | null>(null);
  const [openedNoteIds, setOpenedNoteIds] = useState<number[]>([]);
  const [highlightedLines, setHighlightedLines] = useState<number[]>([]);
  const [isLetterOpened, setIsLetterOpened] = useState<boolean>(false);
  const [isLetterStamped, setIsLetterStamped] = useState<boolean>(false);
  const [burst, setBurst] = useState<CelebrationBurst | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentStep]);

  useEffect(() => {
    return () => {
      ambientMusic.stop();
    };
  }, []);

  const triggerBurst = (intensity: 'soft' | 'grand' = 'soft') => {
    setBurst({ id: Date.now() + Math.random(), intensity });
    ambientMusic.playSparkleChime();
  };

  const goToStep = (step: number) => {
    const clamped = Math.max(1, Math.min(6, step));
    setCurrentStep(clamped);
    setMaxUnlockedStep((prev) => Math.max(prev, clamped));
  };

  const handleOpenGift = () => {
    triggerBurst('grand');
    goToStep(2);
  };

  const handleSelectDiaryMemory = (id: string | null) => {
    setSelectedDiaryMemoryId(id);
    if (!id) return;
    setDiscoveredDiaryIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      triggerBurst(next.length === DIARY_MEMORIES.length ? 'grand' : 'soft');
      return next;
    });
  };

  const handleOpenNote = (id: number) => {
    setOpenedNoteIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      triggerBurst(next.length === THANK_YOU_NOTES.length ? 'grand' : 'soft');
      return next;
    });
  };

  const handleOpenAllNotes = () => {
    setOpenedNoteIds(THANK_YOU_NOTES.map((n) => n.id));
    triggerBurst('grand');
  };

  const handleToggleHighlight = (index: number) => {
    setHighlightedLines((prev) => {
      const exists = prev.includes(index);
      if (!exists) {
        triggerBurst('soft');
        return [...prev, index];
      }
      return prev.filter((item) => item !== index);
    });
  };

  const handleOpenLetter = () => {
    setIsLetterOpened(true);
    triggerBurst('grand');
  };

  const handleStampLetter = () => {
    setIsLetterStamped(true);
    triggerBurst('grand');
  };

  const toggleMusic = () => {
    if (isMusicPlaying) {
      ambientMusic.stop();
      setIsMusicPlaying(false);
    } else {
      const started = ambientMusic.start();
      setIsMusicPlaying(started);
    }
  };

  return (
    <div className="paper-canvas min-h-screen flex flex-col text-[#221F1D]">
      <CelebrationCanvas burst={burst} />

      {/* Compact 3-zone top bar */}
      <header className="sticky top-0 z-30 border-b border-[#E3DCCF]/90 bg-[#FAF6EE]/92 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-6 px-4 sm:px-8">
          {/* Zone 1: Brand wordmark */}
          <button
            type="button"
            onClick={() => goToStep(1)}
            className="min-h-[44px] flex items-center gap-2 font-display text-xl font-semibold tracking-tight text-[#221F1D] transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A82D72] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Gift className="h-4 w-4 text-[#A82D72]" aria-hidden="true" />
            <span>For Pari</span>
          </button>

          {/* Zone 2: Discovered chapters on desktop */}
          <nav
            aria-label="Diary chapters"
            className="hidden md:flex items-center gap-6 text-xs tracking-wide text-[#635B54]"
          >
            {CHAPTERS.filter((ch) => ch.id <= maxUnlockedStep).map((chapter) => {
              const isActive = chapter.id === currentStep;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => goToStep(chapter.id)}
                  aria-current={isActive ? 'step' : undefined}
                  className={`min-h-[44px] px-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'font-semibold text-[#A82D72] underline decoration-[#A82D72] underline-offset-8'
                      : 'hover:text-[#221F1D]'
                  }`}
                >
                  {chapter.title}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Non-autoplaying music toggle */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={toggleMusic}
              aria-pressed={isMusicPlaying}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A82D72] whitespace-nowrap shrink-0 cursor-pointer ${
                isMusicPlaying
                  ? 'border-[#A82D72]/45 bg-[#FDF3F8] text-[#A82D72]'
                  : 'border-[#DCD3C4] bg-[#FFFDF9] text-[#4C453F] hover:border-[#A82D72]/50 hover:text-[#221F1D]'
              }`}
            >
              {isMusicPlaying ? (
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{isMusicPlaying ? 'Music On' : 'Play Music'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Colorful gradient reading progress bar */}
      <div className="h-[3px] w-full bg-[#ECE5D8]">
        <div
          className="h-full bg-gradient-to-r from-[#C82829] via-[#A82D72] to-[#527BB8] transition-transform duration-500 ease-out origin-left"
          style={{ transform: `scaleX(${currentStep / 6})` }}
        />
      </div>

      <main className="flex flex-1 flex-col justify-center">
        {/* SCREEN 1: THE WELCOME (WRAPPED GIFT COVER) */}
        {currentStep === 1 && (
          <section
            aria-labelledby="welcome-heading"
            className="animate-memory-in mx-auto flex w-full max-w-4xl flex-col items-center justify-center px-5 py-10 sm:px-8 sm:py-16"
          >
            <div className="relative w-full max-w-xl">
              {/* Floating colourful scrapbook charms around the gift card */}
              <div
                aria-hidden="true"
                className="animate-float-slow pointer-events-none absolute -left-3 -top-5 hidden sm:flex h-12 w-12 -rotate-12 items-center justify-center rounded-xl border border-[#EBC9DA] bg-[#FDF3F8] shadow-sm"
              >
                <span className="font-hand text-xl font-semibold text-[#A82D72]">Sweet</span>
              </div>
              <div
                aria-hidden="true"
                className="animate-float-slow pointer-events-none absolute -right-4 top-12 hidden sm:flex h-12 w-12 rotate-12 items-center justify-center rounded-xl border border-[#C8DAF0] bg-[#F1F6FC] shadow-sm"
                style={{ animationDelay: '1.1s' }}
              >
                <Sparkles className="h-5 w-5 text-[#527BB8]" />
              </div>

              {/* Wrapped Gift Box Card */}
              <div className="relative overflow-hidden rounded-2xl border border-[#E2D6C5] bg-[#FFFDF9] px-6 py-12 text-center shadow-[0_26px_60px_-20px_rgba(168,45,114,0.22),0_10px_24px_-12px_rgba(38,31,29,0.12)] sm:px-12 sm:py-14">
                {/* Satin Gift Ribbon Crossing Vertically & Horizontally */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-2.5 bg-gradient-to-r from-[#C82829] via-[#A82D72] to-[#765FA6]"
                />

                {/* Gift Bow Illustration */}
                <div className="mx-auto flex justify-center">
                  <svg
                    width="88"
                    height="46"
                    viewBox="0 0 88 46"
                    aria-hidden="true"
                    className="drop-shadow-xs"
                  >
                    <path
                      d="M 44 26 C 28 6, 6 10, 10 26 C 14 38, 34 32, 44 26 Z"
                      fill="#A82D72"
                    />
                    <path
                      d="M 44 26 C 60 6, 82 10, 78 26 C 74 38, 54 32, 44 26 Z"
                      fill="#C82829"
                    />
                    <path d="M 40 28 L 28 44 L 38 40 Z" fill="#8E1D25" />
                    <path d="M 48 28 L 60 44 L 50 40 Z" fill="#86215A" />
                    <circle cx="44" cy="25" r="7" fill="#765FA6" stroke="#FFFDF9" strokeWidth="2" />
                  </svg>
                </div>

                <p className="mt-4 text-xs uppercase tracking-[0.2em] text-[#765FA6]">
                  From Yashiii · A Digital Memory Gift
                </p>

                <h1
                  id="welcome-heading"
                  className="mt-4 font-display text-[clamp(2.75rem,7vw,4.5rem)] font-medium leading-[1.06] tracking-tight text-[#221F1D] text-balance"
                >
                  Hey Pari!
                </h1>

                <div
                  className="mx-auto my-6 h-[2px] w-16 rounded-full bg-gradient-to-r from-[#C82829] via-[#A82D72] to-[#527BB8]"
                  aria-hidden="true"
                />

                <p className="mx-auto max-w-md text-base sm:text-lg leading-relaxed text-[#4E4741] text-balance">
                  I have preserved a little memory, and there&apos;s something I want you to see.
                </p>

                <div className="mt-9">
                  <button
                    type="button"
                    onClick={handleOpenGift}
                    className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#C82829] via-[#A82D72] to-[#765FA6] px-8 py-3.5 text-sm font-medium tracking-wide text-white shadow-[0_14px_30px_-10px_rgba(168,45,114,0.5)] transition-all duration-200 hover:brightness-105 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A82D72] whitespace-nowrap cursor-pointer"
                  >
                    <Gift className="h-4 w-4" aria-hidden="true" />
                    <span>Open Your Surprise</span>
                  </button>
                </div>

                <p className="mt-6 text-xs text-[#6E645C]">
                  Digital diary page · 7 thank-you notes · Personal letter from Yashiii
                </p>
              </div>
            </div>
          </section>
        )}

        {/* SCREEN 2: OUR LITTLE MEMORY (INTERACTIVE DIGITAL DIARY RECREATION) */}
        {currentStep === 2 && (
          <section
            aria-labelledby="memory-heading"
            className="animate-memory-in mx-auto w-full max-w-6xl px-5 py-8 sm:px-8 sm:py-12"
          >
            <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-12">
              {/* Mobile heading */}
              <div className="lg:hidden text-center">
                <p className="text-xs uppercase tracking-[0.18em] text-[#C82829]">
                  Chapter 02 · Our Little Memory
                </p>
                <h2
                  id="memory-heading-mobile"
                  className="mt-2.5 font-display text-3xl font-medium leading-tight text-[#221F1D] text-balance"
                >
                  Some memories are too precious to throw away.
                </h2>
              </div>

              {/* Digital Diary Page Recreation */}
              <div className="lg:col-span-6">
                <DigitalDiaryPage
                  discoveredIds={discoveredDiaryIds}
                  selectedMemoryId={selectedDiaryMemoryId}
                  onSelectMemory={handleSelectDiaryMemory}
                />
              </div>

              {/* Story context, interactive features & continue */}
              <div className="lg:col-span-6 flex flex-col items-center text-center lg:items-start lg:text-left">
                <div className="hidden lg:block">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#C82829]">
                    Chapter 02 · Our Little Memory
                  </p>
                  <h2
                    id="memory-heading"
                    className="mt-3 font-display text-4xl xl:text-[44px] font-medium leading-[1.14] text-[#221F1D] text-balance"
                  >
                    Some memories are too precious to throw away.
                  </h2>
                  <div
                    className="my-6 h-[2px] w-16 rounded-full bg-gradient-to-r from-[#C82829] via-[#A82D72] to-[#527BB8]"
                    aria-hidden="true"
                  />
                </div>

                <p className="max-w-md text-base sm:text-lg leading-[1.8] text-[#3F3A35]">
                  These little wrappers might look ordinary, but they hold a memory that I wanted to keep.
                </p>

                {/* Interactive memory element palette */}
                <div className="mt-6 w-full max-w-md rounded-2xl border border-[#E2D6C5] bg-[#FFFDF9] p-4 sm:p-5 text-left shadow-xs">
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#635B54]">
                    Tap any keepsake to read its story
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                    {DIARY_MEMORIES.map((item) => {
                      const isFound = discoveredDiaryIds.includes(item.id);
                      const isSelected = selectedDiaryMemoryId === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectDiaryMemory(item.id)}
                          className="flex min-h-[40px] items-center gap-2 rounded-lg px-2.5 py-1.5 text-left transition-colors cursor-pointer"
                          style={{
                            backgroundColor: isSelected
                              ? `${item.accentColor}22`
                              : isFound
                                ? `${item.accentColor}12`
                                : '#F7F3EB',
                            color: isFound || isSelected ? item.accentColor : '#4C453F',
                            outline: isSelected ? `1px solid ${item.accentColor}` : 'none',
                          }}
                        >
                          <span
                            className="h-2 w-2 shrink-0 rounded-full"
                            style={{ backgroundColor: item.accentColor }}
                            aria-hidden="true"
                          />
                          <span className="truncate font-medium">{item.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                  <button
                    type="button"
                    onClick={() => goToStep(3)}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#8E1D25] via-[#A82D72] to-[#765FA6] px-8 py-3.5 text-sm font-medium tracking-wide text-white shadow-md transition-all duration-200 hover:brightness-105 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A82D72] whitespace-nowrap cursor-pointer"
                  >
                    <span>Open Your Thank-You Notes</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* SCREEN 3: A LITTLE THANK YOU */}
        {currentStep === 3 && (
          <ThankYouNotes
            openedIds={openedNoteIds}
            onOpenNote={handleOpenNote}
            onOpenAll={handleOpenAllNotes}
            onContinue={() => goToStep(4)}
          />
        )}

        {/* SCREEN 4: THINGS I WANT YOU TO KNOW */}
        {currentStep === 4 && (
          <DiaryStoryEntry
            highlightedIndices={highlightedLines}
            onToggleHighlight={handleToggleHighlight}
            onContinue={() => goToStep(5)}
          />
        )}

        {/* SCREEN 5: A LETTER FOR YOU */}
        {currentStep === 5 && (
          <LetterStationery
            isOpened={isLetterOpened}
            isStamped={isLetterStamped}
            onOpenLetter={handleOpenLetter}
            onStampLetter={handleStampLetter}
            onContinue={() => {
              triggerBurst('grand');
              goToStep(6);
            }}
          />
        )}

        {/* SCREEN 6: ONE LAST THING */}
        {currentStep === 6 && (
          <FinaleGiftScreen
            discoveredCount={discoveredDiaryIds.length}
            openedNotesCount={openedNoteIds.length}
            highlightedCount={highlightedLines.length}
            isStamped={isLetterStamped}
            onCelebrate={() => triggerBurst('grand')}
            onRevisitDiary={() => goToStep(2)}
            onRestart={() => goToStep(1)}
          />
        )}
      </main>

      {/* Quiet footer with step-back navigation */}
      <footer className="border-t border-[#E3DCCF]/80 px-4 py-3.5 sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 text-xs text-[#635B54]">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={() => goToStep(currentStep - 1)}
              className="inline-flex min-h-[44px] items-center gap-1.5 px-2 font-medium text-[#4C453F] transition-colors hover:text-[#A82D72] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A82D72] whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Previous Page</span>
            </button>
          ) : (
            <span className="py-2">Wrapped with care by Yashiii · For Pari</span>
          )}

          <div className="flex items-center gap-2 tabular-nums">
            <span>Page 0{currentStep}</span>
            <span aria-hidden="true">/</span>
            <span>06</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
