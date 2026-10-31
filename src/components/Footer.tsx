export function Footer() {
  const d =
    "M0,64 C360,112 360,16 720,64 C1080,112 1080,16 1440,64 C1800,112 1800,16 2160,64 C2520,112 2520,16 2880,64 L2880,120 L0,120 Z";
  return (
    <footer className="relative overflow-hidden">
      {/* Layered seamless waves that rise straight out of the page background */}
      <div className="pointer-events-none relative h-20 w-full overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 2880 120" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-full w-[200%] wave-slide-slow fill-primary/10">
          <path d={d} />
        </svg>
        <svg viewBox="0 0 2880 120" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-[80%] w-[200%] wave-slide-mid fill-primary/15">
          <path d={d} />
        </svg>
        <svg viewBox="0 0 2880 120" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-[60%] w-[200%] wave-slide fill-primary-soft">
          <path d={d} />
        </svg>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 bg-primary-soft px-6 pb-5 pt-1 text-xs text-muted-foreground lg:px-8">
        <span>© 2026 TechFix Computer Services. All rights reserved.</span>
        <span>Invoicing & inventory for computer sales and repair</span>
      </div>
    </footer>
  );
}
