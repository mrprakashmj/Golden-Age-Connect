import Link from 'next/link';
import { Phone } from 'lucide-react';

export function AppFooter() {
  return (
    <footer className="border-t bg-secondary">
      <div className="container py-8">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="flex flex-col items-center gap-2 md:items-start">
            <h3 className="text-xl font-bold">GoldenAgeConnect</h3>
            <p className="text-muted-foreground">
              Your friendly guide in the digital world.
            </p>
          </div>
          <div className="flex flex-col items-center gap-4 md:items-end">
            <div className="flex items-center gap-2 text-xl font-semibold">
              <Phone className="h-7 w-7" />
              <span>(123) 456-7890</span>
            </div>
            <nav className="flex gap-4 text-lg">
              <Link href="/" className="text-muted-foreground hover:text-foreground">
                Home
              </Link>
              <Link href="/#articles" className="text-muted-foreground hover:text-foreground">
                Articles
              </Link>
              <Link href="/help" className="text-muted-foreground hover:text-foreground">
                Help
              </Link>
            </nav>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} GoldenAgeConnect. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
