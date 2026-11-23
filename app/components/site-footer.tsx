function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="flex flex-wrap items-start justify-between gap-4 border-border pt-6 pb-10 text-[13px] text-foreground/70">
      <div className="flex flex-col gap-1">
        <span>&copy; 2026 We (ARE) the People</span>
        {/* Same as whatsyourtake.us: each link carries its own padding so the
            tap targets are ~42px and sit apart; the negative margins cancel
            that padding so the row still lines up with the text above it. */}
        <div className="-mb-3 flex items-center gap-3">
          <a
            href="https://www.instagram.com/wrtp.us/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram: @wrtp.us"
            className="-ml-3 p-3 text-foreground/70 hover:text-accent"
          >
            <InstagramIcon className="size-[18px]" />
          </a>
          <a
            href="mailto:info@wearethepeople.us"
            className="py-3 text-foreground/70 hover:text-accent"
          >
            info@wearethepeople.us
          </a>
        </div>
      </div>
      <span>Before labels&ensp;&middot;&ensp;We're people</span>
    </footer>
  );
}
