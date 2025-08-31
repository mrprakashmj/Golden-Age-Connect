import Link from 'next/link';
import { Phone } from 'lucide-react';
import { AccessibilityControls } from '@/components/accessibility-controls';

export function AppHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center">
        <div className="mr-8 flex items-center">
          <Link href="/" className="text-xl font-bold md:text-2xl">
            GoldenAgeConnect
          </Link>
        </div>
        <nav className="hidden items-center gap-6 text-sm md:flex">
          <Link
            href="/"
            className="text-lg font-medium text-foreground/70 transition-colors hover:text-foreground"
          >
            Home
          </Link>
          <Link
            href="/#articles"
            className="text-lg font-medium text-foreground/70 transition-colors hover:text-foreground"
          >
            Articles
          </Link>
          <Link
            href="/help"
            className="text-lg font-medium text-foreground/70 transition-colors hover:text-foreground"
          >
            Help
          </Link>
        </nav>
        <div className="ml-auto flex items-center gap-4 md:gap-6">
          <div className="hidden items-center gap-2 text-lg font-semibold sm:flex">
            <Phone className="h-6 w-6" />
            <span>(123) 456-7890</span>
          </div>
          <AccessibilityControls />
        </div>
      </div>
    </header>
  );
}
