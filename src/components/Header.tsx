import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'The Gap', href: '#the-gap' },
  { label: 'Live Demo', href: '#live-demo' },
  { label: 'Boma Yangu', href: '#boma-yangu' },
  { label: 'Economics', href: '#economics' },
  { label: 'The Memo', href: '#the-memo' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/95 backdrop-blur-sm no-print">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-semibold tracking-tight text-ink whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-civic"
        >
          BomaRent
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-ink-muted"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-ink underline-offset-8 hover:underline transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-civic"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#live-demo"
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-civic px-4 py-2 text-sm font-medium text-white hover:bg-civic-hover transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-civic"
          >
            Try Sandbox
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-hairline text-ink hover:bg-mist transition-colors focus-visible:outline-2 focus-visible:outline-civic"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-hairline bg-surface px-6 py-4 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-sm font-medium text-ink hover:text-civic transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#live-demo"
            onClick={() => setMobileOpen(false)}
            className="mt-3 block w-full rounded-md bg-civic px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-civic-hover transition-colors"
          >
            Try Sandbox
          </a>
        </nav>
      )}
    </header>
  );
}
