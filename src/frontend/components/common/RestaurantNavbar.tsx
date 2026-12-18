"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, Drawer, IconButton, Separator } from "@frontend/components/ui";
import { LANDING_NAV_LINKS, RESTAURANT_INFO } from "@frontend/data/restaurant";

export function RestaurantNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-bg-primary/85 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#home"
          className="group flex items-center gap-3 focus-visible:outline-none"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border-accent bg-accent-subtle text-accent transition-colors group-hover:bg-accent group-hover:text-text-inverse"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2v20" />
              <path d="M8 2v6a4 4 0 0 0 8 0V2" />
              <path d="M12 2v6" />
            </svg>
          </span>
          <div className="flex flex-col">
            <span className="font-display text-lg font-semibold tracking-wider text-text-primary sm:text-xl">
              {RESTAURANT_INFO.name}
            </span>
            <span className="hidden text-[10px] tracking-[0.22em] text-accent uppercase sm:block">
              {RESTAURANT_INFO.established}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {LANDING_NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium tracking-wide text-text-secondary transition-colors hover:text-accent-hover"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA & Mobile Trigger */}
        <div className="flex items-center gap-3">
          <Link href="/menu" className="hidden sm:inline-flex">
            <Button size="sm" variant="primary">
              Explore Menu
            </Button>
          </Link>

          <IconButton
            aria-label="Open navigation menu"
            variant="surface"
            size="sm"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(true)}
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 7h16" />
              <path d="M4 12h16" />
              <path d="M4 17h16" />
            </svg>
          </IconButton>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <Drawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        side="right"
        title={RESTAURANT_INFO.name}
        description={RESTAURANT_INFO.tagline}
      >
        <nav
          aria-label="Mobile navigation"
          className="flex flex-col gap-1 py-2"
        >
          {LANDING_NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex h-12 items-center justify-between rounded-md px-3 text-base font-medium text-text-primary transition-colors hover:bg-surface-elevated hover:text-accent-hover"
            >
              <span>{link.label}</span>
              <span aria-hidden="true" className="text-text-muted">
                →
              </span>
            </a>
          ))}
        </nav>

        <Separator className="my-5" />

        <div className="space-y-4">
          <Link
            href="/menu"
            onClick={() => setMobileMenuOpen(false)}
            className="block"
          >
            <Button variant="primary" size="lg" fullWidth>
              Explore Menu
            </Button>
          </Link>

          <p className="text-center text-xs text-text-muted">
            {RESTAURANT_INFO.address}
          </p>
        </div>
      </Drawer>
    </header>
  );
}
