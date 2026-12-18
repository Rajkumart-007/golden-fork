"use client";

import Image from "next/image";
import { Badge } from "@frontend/components/ui";
import { RESTAURANT_INFO } from "@frontend/data/restaurant";

export interface MenuHeroSectionProps {
  restaurantName: string;
  tableNumber: number | null;
  isOpen: boolean;
}

export function MenuHeroSection({
  restaurantName,
  tableNumber,
  isOpen,
}: MenuHeroSectionProps) {
  return (
    <section
      aria-label="Restaurant welcome"
      className="relative overflow-hidden border-b border-border-subtle bg-bg-secondary"
    >
      {/* Subtle Ambient Restaurant Background Image */}
      <div className="pointer-events-none absolute inset-0 opacity-25">
        <Image
          src="/images/restaurant/hero-table.jpg"
          alt="The Golden Fork candlelit dining room"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bg-primary/70 via-bg-primary/80 to-bg-secondary" />
      </div>

      {/* Decorative Gold Botanical Corner Flourish */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        fill="none"
        className="pointer-events-none absolute -right-4 -top-4 h-28 w-28 text-accent/25 sm:h-36 sm:w-36"
      >
        <path
          d="M110 10C82 14 58 34 44 62M110 10C96 36 86 64 84 96M72 28C56 26 42 32 32 44M92 48C78 52 68 62 62 76"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>

      <div className="animate-fade-up relative z-10 mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              {tableNumber !== null ? (
                <Badge variant="accent" size="sm">
                  Table {String(tableNumber).padStart(2, "0")} · QR Menu
                </Badge>
              ) : (
                <Badge variant="outline" size="sm">
                  Digital QR Menu
                </Badge>
              )}
              <Badge variant={isOpen ? "success" : "error"} size="sm">
                {isOpen ? "Open for Service" : "Currently Closed"}
              </Badge>
            </div>

            <h1 className="font-display text-3xl font-semibold tracking-wider text-text-primary sm:text-4xl">
              {restaurantName}
            </h1>

            <p className="max-w-xl text-xs leading-relaxed text-text-secondary sm:text-sm">
              {RESTAURANT_INFO.tagline}. Tap any dish to explore ingredients,
              nutrition, or 4D table preview, then place one combined order for
              your table.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
