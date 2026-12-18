import Image from "next/image";
import { Separator } from "@frontend/components/ui";
import { RESTAURANT_INFO } from "@frontend/data/restaurant";

export function StorySection() {
  return (
    <section
      id="story"
      className="border-b border-border-subtle bg-bg-primary py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Editorial Image Composition */}
        <div className="relative lg:col-span-6">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-border-default bg-surface-card shadow-lg sm:aspect-[16/12] lg:aspect-[4/4.6]">
            <Image
              src="/images/restaurant/story-chef.jpg"
              alt="Chef plating a signature dish at The Golden Fork"
              fill
              sizes="(max-width: 1024px) 100vw, 520px"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-bg-primary/60 via-transparent to-transparent"
            />
          </div>

          {/* Editorial Accent Frame */}
          <div className="mt-4 rounded-lg border border-border-accent bg-surface-card/95 p-4 shadow-md sm:absolute sm:-bottom-5 sm:right-6 sm:mt-0 sm:max-w-xs sm:backdrop-blur-md">
            <p className="text-label-uppercase text-accent">Our Philosophy</p>
            <p className="mt-1 font-display text-lg leading-snug text-text-primary">
              &ldquo;Restraint allows the finest ingredients to speak for
              themselves.&rdquo;
            </p>
          </div>
        </div>

        {/* Story Copy */}
        <div className="space-y-6 lg:col-span-6">
          <p className="text-label-uppercase text-accent">Our Story</p>
          <h2 className="text-display-lg text-text-primary">
            Crafted for Unhurried Evenings Since 2018.
          </h2>
          <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
            Founded in the heart of Mercer Atelier Row,{" "}
            <span className="font-medium text-text-primary">
              {RESTAURANT_INFO.name}
            </span>{" "}
            was conceived as a sanctuary where open-hearth cooking meets quiet
            architectural elegance. Every detail—from hand-thrown stoneware to
            the warmth of our dining room—is composed to slow down time.
          </p>
          <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
            Our kitchen works directly with coastal day-boat fishermen, alpine
            foragers, and heritage farms to shape a menu that evolves gently
            with each micro-season.
          </p>

          <Separator variant="subtle" />

          <div className="grid grid-cols-2 gap-6 pt-1 sm:grid-cols-3">
            <div>
              <p className="font-display text-3xl font-semibold text-accent-hover">
                42
              </p>
              <p className="mt-1 text-xs text-text-muted">
                Intimate Dining Seats
              </p>
            </div>
            <div>
              <p className="font-display text-3xl font-semibold text-accent-hover">
                180+
              </p>
              <p className="mt-1 text-xs text-text-muted">
                Cellar Wine Labels
              </p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="font-display text-3xl font-semibold text-accent-hover">
                100%
              </p>
              <p className="mt-1 text-xs text-text-muted">
                Seasonal Sourcing
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
