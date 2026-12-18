import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { DiaryViewer } from './components/DiaryViewer';
import { LetterStationery } from './components/LetterStationery';
import { ThankYouNotes } from './components/ThankYouNotes';
import { CHAPTERS, DIARY_IMAGE_SRC, STORY_PARAGRAPHS } from './data/storyContent';
import { ambientMusic } from './utils/ambientMusic';

export default function App() {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [maxUnlockedStep, setMaxUnlockedStep] = useState<number>(1);
  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentStep]);

  useEffect(() => {
    return () => {
      ambientMusic.stop();
    };
  }, []);

  const goToStep = (step: number) => {
    const clamped = Math.max(1, Math.min(6, step));
    setCurrentStep(clamped);
    setMaxUnlockedStep((prev) => Math.max(prev, clamped));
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
      {/* Compact 3-zone top bar (<15% mobile height) */}
      <header className="sticky top-0 z-30 border-b border-[#E3DCCF]/90 bg-[#FAF7F2]/92 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-6 px-4 sm:px-8">
          {/* Zone 1: Brand wordmark */}
          <button
            type="button"
            onClick={() => goToStep(1)}
            className="min-h-[44px] flex items-center font-display text-xl font-medium tracking-tight text-[#221F1D] transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D293B] whitespace-nowrap shrink-0 cursor-pointer"
          >
            For Pari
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
                      ? 'font-medium text-[#7D293B] underline decoration-[#7D293B] underline-offset-8'
                      : 'hover:text-[#221F1D]'
                  }`}
                >
                  {chapter.title}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Explicit non-autoplaying music toggle */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={toggleMusic}
              aria-pressed={isMusicPlaying}
              className={`inline-flex min-h-[44px] items-center gap-2 border px-3.5 py-2 text-xs font-medium tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D293B] whitespace-nowrap shrink-0 cursor-pointer ${
                isMusicPlaying
                  ? 'border-[#7D293B]/40 bg-[#7D293B]/8 text-[#7D293B]'
                  : 'border-[#DCD3C4] bg-[#FFFDF9] text-[#4C453F] hover:border-[#BFAEA0] hover:text-[#221F1D]'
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

      {/* Subtle reading progress indicator */}
      <div className="h-[2px] w-full bg-[#ECE5D8]">
        <div
          className="h-full bg-[#7D293B] transition-transform duration-500 ease-out origin-left"
          style={{ transform: `scaleX(${currentStep / 6})` }}
        />
      </div>

      <main className="flex flex-1 flex-col justify-center">
        {/* SCREEN 1: THE WELCOME */}
        {currentStep === 1 && (
          <section
            aria-labelledby="welcome-heading"
            className="animate-memory-in mx-auto flex w-full max-w-3xl flex-col items-center justify-center px-6 py-16 text-center sm:py-24"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-[#635B54]">
              A Keepsake Diary
            </p>

            <h1
              id="welcome-heading"
              className="mt-6 font-display text-[clamp(2.75rem,7vw,4.5rem)] font-medium leading-[1.08] tracking-tight text-[#221F1D] text-balance"
            >
              Hey Pari!
            </h1>

            <div className="my-7 h-px w-14 bg-[#CBBFA9]" aria-hidden="true" />

            <p className="max-w-md text-base sm:text-lg leading-relaxed text-[#4E4741] text-balance">
              I have preserved a little memory, and there&apos;s something I want you to see.
            </p>

            <div className="mt-10">
              <button
                type="button"
                onClick={() => goToStep(2)}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#7D293B] px-8 py-3.5 text-sm font-medium tracking-wide text-[#FAF7F2] shadow-[0_12px_28px_-10px_rgba(125,41,59,0.45)] transition-all duration-200 hover:bg-[#66202F] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7D293B] whitespace-nowrap cursor-pointer"
              >
                <span>Open Your Surprise</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </section>
        )}

        {/* SCREEN 2: OUR LITTLE MEMORY */}
        {currentStep === 2 && (
          <section
            aria-labelledby="memory-heading"
            className="animate-memory-in mx-auto w-full max-w-5xl px-5 py-8 sm:px-8 sm:py-12"
          >
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Mobile heading appears first; on desktop sits neatly in right editorial column */}
              <div className="lg:hidden text-center">
                <p className="text-xs uppercase tracking-[0.18em] text-[#635B54]">
                  Chapter 02 · Our Little Memory
                </p>
                <h2
                  id="memory-heading-mobile"
                  className="mt-2.5 font-display text-3xl font-medium leading-tight text-[#221F1D] text-balance"
                >
                  Some memories are too precious to throw away.
                </h2>
              </div>

              {/* Exact Diary Photograph (centerpiece, unobstructed) */}
              <div className="lg:col-span-6">
                <DiaryViewer imageSrc={DIARY_IMAGE_SRC} />
              </div>

              {/* Story context & continue button */}
              <div className="lg:col-span-6 flex flex-col items-center text-center lg:items-start lg:text-left">
                <div className="hidden lg:block">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#635B54]">
                    Chapter 02 · Our Little Memory
                  </p>
                  <h2
                    id="memory-heading"
                    className="mt-3 font-display text-4xl xl:text-[42px] font-medium leading-[1.15] text-[#221F1D] text-balance"
                  >
                    Some memories are too precious to throw away.
                  </h2>
                  <div className="my-6 h-px w-12 bg-[#CBBFA9]" aria-hidden="true" />
                </div>

                <p className="max-w-md text-base sm:text-lg leading-[1.8] text-[#3F3A35]">
                  These little wrappers might look ordinary, but they hold a memory that I wanted to keep.
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                  <button
                    type="button"
                    onClick={() => goToStep(3)}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#7D293B] px-7 py-3 text-sm font-medium tracking-wide text-[#FAF7F2] shadow-sm transition-all duration-200 hover:bg-[#66202F] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D293B] whitespace-nowrap cursor-pointer"
                  >
                    <span>Continue</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* SCREEN 3: A LITTLE THANK YOU */}
        {currentStep === 3 && <ThankYouNotes onContinue={() => goToStep(4)} />}

        {/* SCREEN 4: THINGS I WANT YOU TO KNOW */}
        {currentStep === 4 && (
          <section
            aria-labelledby="things-heading"
            className="animate-memory-in mx-auto w-full max-w-3xl px-5 py-8 sm:px-8 sm:py-12"
          >
            <div className="text-center">
              <p className="text-xs uppercase tracking-[0.18em] text-[#635B54]">
                Chapter 04 · A Quiet Entry
              </p>
              <h2
                id="things-heading"
                className="mt-3 font-display text-3xl sm:text-5xl font-medium tracking-tight text-[#221F1D] text-balance"
              >
                Things I Want You to Know
              </h2>
            </div>

            <article className="ruled-stationery mx-auto mt-8 max-w-2xl border border-[#DDD4C4] px-6 py-8 sm:mt-10 sm:px-12 sm:py-12 shadow-[0_20px_44px_-20px_rgba(34,31,29,0.16)]">
              <div className="space-y-6 text-[16px] sm:text-[17px] leading-[1.85] text-[#2A2623]">
                {STORY_PARAGRAPHS.map((paragraph, index) => (
                  <p
                    key={index}
                    style={{ animationDelay: `${index * 90}ms` }}
                    className={`animate-memory-in ${
                      index === STORY_PARAGRAPHS.length - 1
                        ? 'pt-2 font-hand text-3xl sm:text-[32px] leading-snug text-[#7D293B]'
                        : ''
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>

            <div className="mt-9 flex justify-center">
              <button
                type="button"
                onClick={() => goToStep(5)}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#7D293B] px-7 py-3 text-sm font-medium tracking-wide text-[#FAF7F2] shadow-sm transition-all duration-200 hover:bg-[#66202F] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D293B] whitespace-nowrap cursor-pointer"
              >
                <span>Read Your Letter</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </section>
        )}

        {/* SCREEN 5: A LETTER FOR YOU */}
        {currentStep === 5 && <LetterStationery onContinue={() => goToStep(6)} />}

        {/* SCREEN 6: ONE LAST THING */}
        {currentStep === 6 && (
          <section
            aria-labelledby="last-thing-heading"
            className="animate-memory-in mx-auto flex w-full max-w-2xl flex-col items-center justify-center px-6 py-14 text-center sm:py-20"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-[#635B54]">
              Chapter 06 · One Last Thing
            </p>

            <h2
              id="last-thing-heading"
              className="mt-6 font-display text-3xl sm:text-5xl font-medium leading-[1.2] tracking-tight text-[#221F1D] text-balance"
            >
              Pari, never underestimate the difference you make in someone&apos;s life.
            </h2>

            <p className="mt-8 font-hand text-3xl sm:text-4xl text-[#7D293B]">
              Thank you for being you.
            </p>

            <div className="my-9 h-px w-16 bg-[#CBBFA9]" aria-hidden="true" />

            <p className="max-w-lg font-display text-xl sm:text-2xl italic leading-relaxed text-[#4C453F] text-balance">
              Some memories are kept in diaries. Some people are kept in the heart.
            </p>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => goToStep(2)}
                className="inline-flex min-h-[44px] items-center justify-center border border-[#D8CFC0] bg-[#FFFDF9] px-5 py-2.5 text-xs font-medium tracking-wide text-[#221F1D] transition-colors hover:border-[#7D293B] hover:text-[#7D293B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D293B] whitespace-nowrap cursor-pointer"
              >
                Revisit Diary Page
              </button>
              <button
                type="button"
                onClick={() => goToStep(1)}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-medium tracking-wide text-[#635B54] transition-colors hover:text-[#221F1D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D293B] whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Start from Beginning</span>
              </button>
            </div>
          </section>
        )}
      </main>

      {/* Clean quiet footer with step back navigation when past Screen 1 */}
      <footer className="border-t border-[#E3DCCF]/80 px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 text-xs text-[#635B54]">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={() => goToStep(currentStep - 1)}
              className="inline-flex min-h-[44px] items-center gap-1.5 px-2 font-medium text-[#4C453F] transition-colors hover:text-[#221F1D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D293B] whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Previous Page</span>
            </button>
          ) : (
            <span className="py-2">Made with care for Pari</span>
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
