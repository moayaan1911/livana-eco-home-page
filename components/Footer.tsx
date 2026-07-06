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
          <span className="text-foreground/30">·</span>
          <span className="text-foreground/50 text-xs">© 2026</span>
        </div>
      </div>
    </footer>
  );
}
