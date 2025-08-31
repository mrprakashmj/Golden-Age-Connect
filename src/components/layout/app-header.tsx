"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { LogIn, LogOut, User, UserPlus } from 'lucide-react';
import { AccessibilityControls } from '@/components/accessibility-controls';
import { useAuth } from '@/hooks/use-auth';

export function AppHeader() {
  const { user, logout } = useAuth();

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
        <div className="ml-auto flex items-center gap-2 md:gap-4">
          <AccessibilityControls />
          {user ? (
            <>
              <div className="hidden items-center gap-2 text-lg font-semibold sm:flex">
                <User className="h-6 w-6" />
                <span className="truncate max-w-28 md:max-w-40">{user.email}</span>
              </div>
              <Button variant="outline" size="lg" onClick={logout} className="gap-2">
                <LogOut className="h-5 w-5" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </>
          ) : (
            <>
               <Button asChild variant="ghost" size="lg" className="gap-2">
                <Link href="/login">
                  <LogIn className="h-5 w-5" />
                  <span className="hidden sm:inline">Login</span>
                </Link>
              </Button>
              <Button asChild size="lg" className="gap-2">
                <Link href="/signup">
                  <UserPlus className="h-5 w-5" />
                  <span className="hidden sm:inline">Sign Up</span>
                </Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
