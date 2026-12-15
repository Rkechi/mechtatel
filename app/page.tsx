import Image from "next/image";

function TwinGearsIcon() {
  return (
    <span
      className="relative inline-flex h-11 w-12 items-center justify-center"
      aria-hidden="true"
    >
      {/* Primary Cyan Gear */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-8 w-8 -translate-x-1.5 -translate-y-1 text-cyan-300 animate-spin-slow"
      >
        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
        <circle cx="12" cy="12" r="3" />
      </svg>

      {/* Secondary Gold Gear */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="absolute right-0 bottom-0.5 h-5 w-5 text-amber-400 animate-spin-reverse"
      >
        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    </span>
  );
}

function WrenchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-7 w-7 text-amber-300 animate-tilt"
      aria-hidden="true"
    >
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  );
}

function ConstructionConeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-7 w-7 text-cyan-300 animate-float"
      aria-hidden="true"
    >
      <path d="m16.05 10.966-3.038-7.405a1.1 1.1 0 0 0-2.024 0l-3.038 7.405" />
      <path d="m18.5 17-1.644-4.01" />
      <path d="m5.5 17 1.644-4.01" />
      <path d="M3 17h18" />
      <path d="M7.5 13h9" />
      <path d="M9.3 8.5h5.4" />
    </svg>
  );
}

function SparkleCodeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6 text-amber-400 animate-pulse"
      aria-hidden="true"
    >
      <path d="m18 16 4-4-4-4" />
      <path d="m6 8-4 4 4 4" />
      <path d="m14.5 4-5 16" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_top,#1d388c_0%,#0e1d4d_50%,#08112e_100%)] px-6 py-12">
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(56,189,248,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(56,189,248,0.07)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_65%_60%_at_50%_50%,#000_40%,transparent_100%)]"
      />

      {/* Ambient animated brand glow orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl animate-orb-drift sm:h-[28rem] sm:w-[28rem]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-28 h-80 w-80 rounded-full bg-amber-400/15 blur-3xl animate-orb-drift [animation-delay:-6s] sm:h-[28rem] sm:w-[28rem]"
      />

      {/* Main centered content: Logo + Website Under Construction */}
      <main className="relative z-10 flex w-full max-w-2xl flex-col items-center justify-center gap-8 text-center">
        {/* MechTatel Logo from public/logos */}
        <div className="animate-fade-up flex items-center justify-center">
          <div className="animate-float relative flex aspect-[11/5] w-[290px] items-center justify-center overflow-hidden sm:w-[400px] md:w-[480px]">
            <Image
              src="/logos/mechta.png"
              alt="MechTatel — Strengthening Business through service"
              width={600}
              height={600}
              preload
              className="aspect-square h-auto w-full shrink-0 select-none drop-shadow-[0_14px_34px_rgba(0,229,255,0.18)]"
            />
          </div>
        </div>

        {/* Animated icons & "Website Under Construction" text */}
        <section
          aria-label="Status"
          className="animate-fade-up [animation-delay:180ms] flex flex-col items-center gap-5 rounded-3xl border border-white/10 bg-[#091438]/55 px-7 py-7 shadow-[0_20px_60px_rgba(2,6,23,0.5)] backdrop-blur-md sm:px-11 sm:py-8"
        >
          {/* Row of animated construction icons */}
          <div className="flex items-center justify-center gap-5">
            <ConstructionConeIcon />
            <TwinGearsIcon />
            <WrenchIcon />
            <SparkleCodeIcon />
          </div>

          {/* Primary Heading */}
          <div className="flex items-center justify-center gap-3">
            <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-400" />
            </span>
            <h1 className="bg-gradient-to-r from-cyan-200 via-white to-amber-200 bg-clip-text text-xl font-semibold tracking-wide text-transparent sm:text-2xl md:text-3xl">
              Website Under Construction
            </h1>
          </div>

          {/* Sleek animated progress bar */}
          <div
            aria-hidden="true"
            className="relative h-1.5 w-52 overflow-hidden rounded-full bg-white/10 sm:w-64"
          >
            <div className="h-full w-2/5 rounded-full bg-gradient-to-r from-cyan-400 via-sky-300 to-amber-400 animate-shimmer-bar" />
          </div>
        </section>
      </main>
    </div>
  );
}
