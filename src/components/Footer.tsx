export function Footer() {
  return (
    <footer className="relative mt-8 overflow-hidden border-t bg-card">
      {/* Seamless flowing wave: two full periods per layer, sliding exactly one period per loop */}
      <div className="pointer-events-none relative h-20 w-full overflow-hidden" aria-hidden="true">
        <svg
          viewBox="0 0 2880 120"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-[130%] w-[200%] wave-slow fill-primary/15"
        >
          <path d="M0,64 C360,112 360,16 720,64 C1080,112 1080,16 1440,64 C1800,112 1800,16 2160,64 C2520,112 2520,16 2880,64 L2880,120 L0,120 Z" />
        </svg>
        <svg
          viewBox="0 0 2880 120"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-[115%] w-[200%] wave-fast fill-primary/25"
        >
          <path d="M0,72 C360,32 360,112 720,72 C1080,32 1080,112 1440,72 C1800,32 1800,112 2160,72 C2520,32 2520,112 2880,72 L2880,120 L0,120 Z" />
        </svg>
        <svg
          viewBox="0 0 2880 120"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-full w-[200%] wave-mid fill-primary-soft"
        >
          <path d="M0,80 C360,120 360,40 720,80 C1080,120 1080,40 1440,80 C1800,120 1800,40 2160,80 C2520,120 2520,40 2880,80 L2880,120 L0,120 Z" />
        </svg>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 px-6 pb-5 pt-1 text-xs text-muted-foreground lg:px-8">
        <span>© 2026 TechFix Computer Services. All rights reserved.</span>
        <span>Invoicing & inventory for computer sales and repair</span>
      </div>
    </footer>
  );
}
