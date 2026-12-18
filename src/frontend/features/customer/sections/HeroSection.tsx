import Image from "next/image";
import Link from "next/link";
import { Button } from "@frontend/components/ui";
import { RESTAURANT_INFO } from "@frontend/data/restaurant";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-border-subtle bg-bg-primary"
    >
      {/* Subtle Ambient Warm Glow */}
      <div
        aria-hidden="true"
        className="animate-ambient-breathe pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
        {/* Editorial Copy */}
        <div className="animate-fade-up relative z-10 space-y-6 lg:col-span-6">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-border-accent bg-accent-subtle px-3.5 py-1.5">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-accent-hover"
            />
            <span className="text-label-uppercase text-accent-hover">
              {RESTAURANT_INFO.established} · Tasting Room
            </span>
          </div>

          <h1 className="text-display-xl text-text-primary">
            An Intimate Study in Fire, Heritage &amp; Modern Gastronomy.
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
            Welcome to{" "}
            <span className="font-medium text-text-primary">
              {RESTAURANT_INFO.name}
            </span>
            . Explore our seasonal tasting courses, cellar pairings, and
            chef-curated signature plates directly from your table.
          </p>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
            <Link href="/menu" className="w-full sm:w-auto">
              <Button size="lg" variant="primary" fullWidth>
                Explore Menu
              </Button>
            </Link>
            <a href="#story" className="w-full sm:w-auto">
              <Button size="lg" variant="secondary" fullWidth>
                Our Story
              </Button>
            </a>
          </div>
        </div>

        {/* Hero Photography */}
        <div className="relative lg:col-span-6">
          <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl border border-border-default bg-surface-card shadow-elevated">
            <Image
              src="/images/restaurant/hero-table.jpg"
              alt="Candlelit fine dining table setting at The Golden Fork"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 540px"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-bg-primary/65 via-transparent to-transparent"
            />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-lg border border-border-subtle bg-bg-primary/80 px-4 py-3 backdrop-blur-md">
              <div>
                <p className="text-label-uppercase text-accent">
                  Evening Service
                </p>
                <p className="text-sm font-medium text-text-primary">
                  Autumn / Winter Tasting Menu
                </p>
              </div>
              <span className="font-display text-lg text-accent-hover">
                7 Courses
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
