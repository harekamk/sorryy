import { useCallback, useEffect, useRef, useState } from 'react';
import { Heart, PhoneCall, RotateCcw } from 'lucide-react';
import { HuggingBearsSVG, SorryCartoon } from './components/SorryCartoon';
import { InfinityMark } from './components/InfinityMark';

const LOVE_PHOTO_SRC = '/assets/aistudio/39a0beff-4541-412e-9582-bdd12a1cbdb2_2278cffc.jpg';

const PLEAD_REPLIES = [
  {
    label: 'Still a little gussa 😤',
    note: '',
  },
  {
    label: 'hje v gusse ho? 🥺',
    note: 'Acha bbyyy I am holding my ears… please mere naal gll krloo na? 🙏💗',
  },
  {
    label: 'apni cute jehi smile tn dikhaado 🥹',
    note: 'sending you a tight hug, mnn jaao na merre babbyy🥹',
  },
  {
    label: 'Accha maaf krdo pls 😭',
    note: 'Your grumpy face is still the cutest thing ever, but hun gll krloo babbyyy 🫶🏻',
  },
];

const HUG_MESSAGES = [
  'tightest squish hug 🤍',
  'sending you all my warmth, jaan',
  'feels like home in your arms ∞',
  'never letting go of you',
];

const PROMISES = [
  {
    num: '01.',
    title: 'I will always listen to you first',
    body: 'Mai hmesha tuhaadi gll mnaangi😔🫡😘😘😘',
  },
  {
    num: '02.',
    title: 'No going to sleep upset',
    body: 'Even with all these miles between us, I want every night to end with your voice and an "I love you".',
  },
  {
    num: '03.',
    title: 'Pinky promise, always & forever ∞',
    body: 'Counting down every single day until I can hold your hand just like this again. 🫶🏻',
  },
];

export default function App() {
  const [forgiven, setForgiven] = useState(false);
  const [pleadStep, setPleadStep] = useState(0);
  const [hugCount, setHugCount] = useState(0);
  const [isHugging, setIsHugging] = useState(false);
  const [hugNonce, setHugNonce] = useState(0);
  const [showSectionHug, setShowSectionHug] = useState(false);
  const [photoError, setPhotoError] = useState(false);
  const hugTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (hugTimerRef.current !== null) {
        window.clearTimeout(hugTimerRef.current);
      }
    };
  }, []);

  const triggerBearHug = useCallback((stayHugging = false) => {
    setIsHugging(true);
    setHugNonce((n) => n + 1);
    setHugCount((c) => c + 1);

    if (hugTimerRef.current !== null) {
      window.clearTimeout(hugTimerRef.current);
      hugTimerRef.current = null;
    }

    if (!stayHugging) {
      hugTimerRef.current = window.setTimeout(() => {
        setIsHugging(false);
        hugTimerRef.current = null;
      }, 4200);
    }
  }, []);

  const handleForgive = () => {
    setForgiven(true);
    triggerBearHug(true);
  };

  const handlePlead = () => {
    const nextStep = Math.min(pleadStep + 1, PLEAD_REPLIES.length - 1);
    setPleadStep(nextStep);
    if (nextStep === 2) {
      // Show a sweet bear hug right on the "sending you a tight hug" step
      triggerBearHug(false);
    }
  };

  const handleHeaderHug = () => {
    triggerBearHug(forgiven);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHeroHugButton = () => {
    triggerBearHug(true);
  };

  const handleBearTap = () => {
    triggerBearHug(forgiven);
  };

  const handleSectionHug = () => {
    setShowSectionHug(true);
    triggerBearHug(forgiven);
  };

  const handleReplay = () => {
    if (hugTimerRef.current !== null) {
      window.clearTimeout(hugTimerRef.current);
      hugTimerRef.current = null;
    }
    setForgiven(false);
    setIsHugging(false);
    setShowSectionHug(false);
    setPleadStep(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentPlead = PLEAD_REPLIES[pleadStep];
  const hugMessage = HUG_MESSAGES[hugNonce % HUG_MESSAGES.length];

  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* Very subtle ambient floating marks in background (hidden on tiny phones to keep copy crisp) */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden hidden sm:block" aria-hidden="true">
        <span
          className="animate-float-drift absolute top-[14%] left-[4%] lg:left-[6%] text-lg opacity-30"
          style={{ animationDuration: '7.5s' }}
        >
          💗
        </span>
        <span
          className="animate-float-drift absolute top-[28%] right-[4%] lg:right-[7%] text-base opacity-30"
          style={{ animationDuration: '6.8s', animationDelay: '1.2s' }}
        >
          ✨
        </span>
        <span
          className="animate-float-drift absolute bottom-[22%] left-[5%] lg:left-[9%] text-base opacity-25"
          style={{ animationDuration: '8.2s', animationDelay: '2.1s' }}
        >
          🤍
        </span>
        <span
          className="animate-float-drift absolute bottom-[16%] right-[5%] lg:right-[8%] text-lg opacity-30"
          style={{ animationDuration: '7.1s', animationDelay: '0.6s' }}
        >
          ∞
        </span>
      </div>

      {/* Quiet, airy top bar */}
      <header className="relative z-10 max-w-5xl mx-auto px-4 sm:px-8 pt-4 sm:pt-5 pb-2 sm:pb-3 flex items-center justify-between gap-3">
        <a
          href="#top"
          className="font-display text-base sm:text-xl font-semibold tracking-tight text-ink whitespace-nowrap shrink-0"
        >
          for my jaan
        </a>
        <button
          type="button"
          onClick={handleHeaderHug}
          className="inline-flex items-center gap-1.5 sm:gap-2 min-h-[42px] sm:min-h-[44px] px-3.5 sm:px-4 py-2 rounded-full bg-white/85 text-rose-600 font-bold text-xs sm:text-sm shadow-[0_6px_18px_-8px_rgba(191,57,88,0.28)] hover:bg-white active:scale-95 transition-all cursor-pointer whitespace-nowrap shrink-0"
        >
          <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-rose-500 text-rose-500 shrink-0" />
          <span>{hugCount > 0 ? `${hugCount} ${hugCount === 1 ? 'hug' : 'hugs'} sent` : 'Send a hug'}</span>
        </button>
      </header>

      <main id="top" className="relative z-10 max-w-5xl mx-auto px-4 sm:px-8">
        {/* Section 1: Heartfelt apology hero split */}
        <section className="pt-3 pb-10 sm:pt-8 sm:pb-14 lg:py-12 lg:min-h-[76dvh] flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-center">
            {/* Cartoon illustration column (top on mobile, right on desktop) */}
            <div className="lg:col-span-5 lg:order-2 flex justify-center">
              <SorryCartoon
                forgiven={forgiven}
                isHugging={isHugging}
                hugNonce={hugNonce}
                hugMessage={hugMessage}
                pleadingLevel={pleadStep}
                onTap={handleBearTap}
              />
            </div>

            {/* Message column */}
            <div className="lg:col-span-7 lg:order-1 text-center lg:text-left">
              <p className="text-sm font-bold text-rose-600 mb-3 tracking-wide">
                {forgiven ? 'Yayyy you made my whole day 🥹💗' : 'A tiny note from far away · just for you 💌'}
              </p>

              <h1 className="font-display text-[clamp(1.75rem,5.8vw,3.45rem)] font-bold leading-[1.14] tracking-tight text-ink break-words">
                {forgiven
                  ? 'Thank you for forgiving me, babbyyy!! 🫂💗'
                  : 'Sorryy for everything babbyyy.. 🥺💔'}
              </h1>

              <div className="mt-4 sm:mt-5 space-y-3 text-[0.98rem] sm:text-lg leading-relaxed text-ink max-w-xl mx-auto lg:mx-0">
                <p className="font-extrabold text-rose-700 text-[1.12rem] sm:text-[1.35rem]">
                  {forgiven
                    ? 'I promise no more gussa, sirf pyaar aur hugs! 😘'
                    : 'Please mere naal gll krloo.. 🫶🏻'}
                </p>

                <p className="font-bold text-ink break-words">
                  I lovvveee youuu bohotttt saaraaaa jaannee... tuc mera dil hooo.... ❤️✨
                </p>

                <p className="text-ink-muted font-semibold text-[0.93rem] sm:text-base">
                  asi chaahe jinni v durr hoyiye, you are always the closest person to my heart.
                  Missing your voice, your laugh, and the way you make every bad day feel okay.
                  Missing everything about you🥹🥹
                </p>
              </div>

              {/* Dynamic adorable reply when he taps the playful button */}
              {!forgiven && currentPlead.note && (
                <p
                  key={pleadStep}
                  className="animate-soft-fade-up mt-4 text-sm sm:text-base font-bold text-rose-600 max-w-lg mx-auto lg:mx-0"
                >
                  {currentPlead.note}
                </p>
              )}

              {/* Forgiven unlocked joyful line */}
              {forgiven && (
                <div className="animate-soft-fade-up mt-5 inline-flex max-w-full items-center gap-2.5 text-left text-sm sm:text-base font-bold text-rose-700 bg-white/80 px-4 sm:px-5 py-3 rounded-2xl shadow-[0_8px_24px_-12px_rgba(191,57,88,0.28)]">
                  <PhoneCall className="w-4 h-4 text-rose-500 shrink-0" />
                  <span>hun apni pyaari jehi shakal dikhaao🤗</span>
                </div>
              )}

              {/* Primary interactive actions */}
              <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3">
                {!forgiven ? (
                  <>
                    <button
                      type="button"
                      onClick={handleForgive}
                      className="min-h-[48px] sm:min-h-[50px] px-5 sm:px-7 py-3 rounded-full bg-rose-500 text-white font-extrabold text-[0.95rem] sm:text-[0.98rem] leading-snug text-center shadow-[0_12px_26px_-10px_rgba(217,75,106,0.55)] hover:bg-rose-600 active:scale-[0.97] transition-all cursor-pointer whitespace-normal sm:whitespace-nowrap"
                    >
                      Okay fine, maaf kita 🤍
                    </button>
                    <button
                      type="button"
                      onClick={handlePlead}
                      className="min-h-[48px] sm:min-h-[50px] px-5 sm:px-6 py-3 rounded-full bg-white text-ink font-bold text-[0.92rem] sm:text-[0.95rem] leading-snug text-center border border-blush-200 hover:border-rose-300 hover:text-rose-600 active:scale-[0.97] transition-all cursor-pointer whitespace-normal sm:whitespace-nowrap"
                    >
                      {currentPlead.label}
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={handleHeroHugButton}
                      className="min-h-[48px] sm:min-h-[50px] px-5 sm:px-7 py-3 rounded-full bg-rose-500 text-white font-extrabold text-[0.95rem] sm:text-[0.98rem] leading-snug text-center shadow-[0_12px_26px_-10px_rgba(217,75,106,0.55)] hover:bg-rose-600 active:scale-[0.97] transition-all cursor-pointer whitespace-normal sm:whitespace-nowrap"
                    >
                      Send one more tight hug 🫂
                    </button>
                    <button
                      type="button"
                      onClick={handleReplay}
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] sm:min-h-[50px] px-5 sm:px-6 py-3 rounded-full bg-white text-ink-muted font-bold text-sm border border-blush-200 hover:text-rose-600 active:scale-[0.97] transition-all cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-4 h-4 shrink-0" />
                      <span>Replay apology</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Subtle divider */}
        <div className="h-px w-full bg-rose-200/70" aria-hidden="true" />

        {/* Section 2: Love infinity photo + sweet promises */}
        <section className="py-10 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-9 md:gap-8 lg:gap-14 items-center">
            {/* Polaroid frame with the user's attached infinity bracelet photo */}
            <div className="md:col-span-5 flex justify-center">
              <figure className="relative group w-full max-w-[295px] sm:max-w-[340px] lg:max-w-[370px] bg-white p-3 sm:p-4 pb-5 sm:pb-6 rounded-3xl shadow-[0_24px_60px_-24px_rgba(92,43,53,0.28)] -rotate-1 hover:rotate-0 transition-transform duration-300">
                <div
                  className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 w-20 sm:w-24 h-5 sm:h-6 rounded-sm bg-[#fde2e6]/80 backdrop-blur-[1px] rotate-2 shadow-[0_2px_6px_rgba(0,0,0,0.06)]"
                  aria-hidden="true"
                />

                <div className="relative overflow-hidden rounded-[18px] aspect-[3/4] bg-blush-100">
                  {!photoError ? (
                    <img
                      src={LOVE_PHOTO_SRC}
                      alt="Our pinky promise hands with the infinity bracelet"
                      referrerPolicy="no-referrer"
                      onError={() => setPhotoError(true)}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-blush-100 to-blush-200">
                      <InfinityMark className="w-28 h-12 mb-3" />
                      <p className="font-display text-lg font-semibold text-ink">
                        My favorite memory with you
                      </p>
                      <p className="text-sm text-ink-muted mt-1">Infinity &amp; beyond ∞</p>
                    </div>
                  )}
                </div>

                <figcaption className="mt-3.5 sm:mt-4 text-center">
                  <p className="font-display text-base sm:text-lg font-semibold text-ink">
                    You &amp; me, always my day ∞ ❤️
                  </p>
                  <p className="text-xs font-semibold text-ink-muted mt-0.5">
                    That little pinky promise means everything to me
                  </p>
                </figcaption>
              </figure>
            </div>

            {/* Heartfelt infinity promise list */}
            <div className="md:col-span-7">
              <InfinityMark className="w-20 sm:w-24 h-9 sm:h-10 mb-2 mx-auto md:mx-0" />
              <h2 className="font-display text-[clamp(1.55rem,3.4vw,2.4rem)] font-bold text-ink leading-tight text-center md:text-left">
                Love you to infinity &amp; right back to you 🫶🏻
              </h2>
              <p className="mt-3 text-ink-muted font-semibold text-[0.94rem] sm:text-base leading-relaxed text-center md:text-left max-w-xl mx-auto md:mx-0">
                Long distance is hard sometimes, par mera pyaar tuhaade lyi hor vddega hmesha and sorryyy for that day🥹🥹. Mai guruduare pray krke aayi hn..koi ni daantega hun tuhaanu🥹🥹
              </p>
              <p className="mt-2 text-ink-muted font-semibold text-[0.94rem] sm:text-base leading-relaxed text-center md:text-left max-w-xl mx-auto md:mx-0">
                Three tiny promises I want to keep for us:
              </p>

              <div className="mt-5 sm:mt-6 divide-y divide-rose-200/75 border-y border-rose-200/75">
                {PROMISES.map((item) => (
                  <div key={item.num} className="py-3.5 sm:py-4 flex items-baseline gap-3 sm:gap-4">
                    <span className="font-display text-sm font-bold text-rose-500 shrink-0 tabular-nums">
                      {item.num}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-sans text-[0.96rem] sm:text-base font-extrabold text-ink">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-[0.95rem] text-ink-muted font-medium leading-relaxed mt-0.5 break-words">
                        {item.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row flex-wrap items-center justify-center md:justify-start gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={handleSectionHug}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[48px] px-6 py-2.5 rounded-full bg-rose-500 text-white font-extrabold text-sm shadow-[0_10px_22px_-10px_rgba(217,75,106,0.5)] hover:bg-rose-600 active:scale-95 transition-all cursor-pointer whitespace-normal sm:whitespace-nowrap"
                >
                  <span>Tap for a virtual hug 🤗</span>
                </button>
                <span className="text-xs sm:text-sm font-bold text-ink-muted tabular-nums text-center sm:text-left">
                  {hugCount === 0
                    ? '0 hugs waiting · tap to cuddle'
                    : `${hugCount} big virtual ${hugCount === 1 ? 'hug' : 'hugs'} delivered 💗`}
                </span>
              </div>

              {/* Cozy inline animated hugging bears card that appears right here when tapped */}
              {showSectionHug && (
                <div
                  key={hugNonce}
                  className="animate-bubble-pop mt-5 flex flex-col sm:flex-row items-center gap-3.5 sm:gap-4 p-4 sm:pr-6 rounded-3xl bg-white/90 shadow-[0_14px_34px_-16px_rgba(191,57,88,0.28)] border border-rose-200/75"
                >
                  <div className="w-[112px] h-[112px] sm:w-[128px] sm:h-[128px] shrink-0 rounded-full bg-gradient-to-b from-[#ffe2e8] via-[#fff2f4] to-[#fde4dc] flex items-center justify-center overflow-hidden">
                    <HuggingBearsSVG className="w-[96%] h-[96%]" />
                  </div>
                  <div className="text-center sm:text-left min-w-0">
                    <p className="font-display text-base sm:text-lg font-bold text-rose-600">
                      {hugMessage}
                    </p>
                    <p className="text-sm font-semibold text-ink-muted mt-1 leading-relaxed">
                      Sending you a tight, cozy hug across every single mile until we can do this for real. 🤍
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Quiet heartfelt footer */}
      <footer className="relative z-10 max-w-5xl mx-auto px-4 sm:px-8 pt-4 pb-[max(2.5rem,env(safe-area-inset-bottom))] text-center">
        <div className="h-px w-full bg-rose-200/70 mb-5 sm:mb-6" aria-hidden="true" />
        <p className="text-xs sm:text-sm font-bold text-ink-muted">
          Made with all my dil, sirf tuhaade lyi ∞ ❤️
        </p>
      </footer>
    </div>
  );
}
