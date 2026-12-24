import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative border-t border-primary-200/50 py-6 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm">
          <Link href="/faq" className="text-foreground/60 hover:text-primary-500 transition">FAQ</Link>
          <Link href="/terms" className="text-foreground/60 hover:text-primary-500 transition">Terms</Link>
          <Link href="/privacy" className="text-foreground/60 hover:text-primary-500 transition">Privacy</Link>
          <Link href="/support" className="text-foreground/60 hover:text-primary-500 transition">Support</Link>
          <Link href="/app" className="text-foreground/60 hover:text-primary-500 transition">App</Link>
          <a
            href="https://www.instagram.com/livanaeco/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground/60 hover:text-primary-500 transition"
          >
            Instagram
          </a>
          <span className="text-foreground/30">·</span>
          <span className="text-foreground/50 text-xs">© 2026</span>
        </div>
        <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-foreground/50">
          Built by
          <a
            href="https://moayaan.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-foreground/70 hover:text-primary-500 transition"
          >
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" aria-hidden="true">
              <path d="M12 2.2 5.6 12.4 12 16.2l6.4-3.8L12 2.2Z" fill="currentColor" opacity="0.85" />
              <path d="M12 17.4 5.6 13.6 12 21.8l6.4-8.2L12 17.4Z" fill="currentColor" opacity="0.6" />
            </svg>
            moayaan.eth
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" aria-hidden="true">
              <path d="M12 2.2 5.6 12.4 12 16.2l6.4-3.8L12 2.2Z" fill="currentColor" opacity="0.85" />
              <path d="M12 17.4 5.6 13.6 12 21.8l6.4-8.2L12 17.4Z" fill="currentColor" opacity="0.6" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
