import Link from "next/link";
import { Button, Card } from "@frontend/components/ui";
import { EXPERIENCE_PILLARS } from "@frontend/data/restaurant";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="bg-bg-secondary py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl space-y-3 text-center">
          <p className="text-label-uppercase text-accent">
            The Dining Experience
          </p>
          <h2 className="text-display-lg text-text-primary">
            Precision in Every Detail
          </h2>
          <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
            From morning market selection to tableside service, three quiet
            disciplines define every evening at our tables.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {EXPERIENCE_PILLARS.map((pillar) => (
            <Card
              key={pillar.id}
              variant="elevated"
              padding="lg"
              className="flex flex-col justify-between transition-colors duration-300 hover:border-border-accent"
            >
              <div className="space-y-3">
                <p className="text-label-uppercase text-accent">
                  {pillar.eyebrow}
                </p>
                <h3 className="font-display text-2xl font-semibold text-text-primary">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-text-secondary">
                  {pillar.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* Closing Explore Menu Banner */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-xl border border-border-accent/50 bg-surface-card px-6 py-8 text-center sm:flex-row sm:px-10 sm:text-left">
          <div className="space-y-1.5">
            <p className="text-label-uppercase text-accent">
              Ready at Your Table
            </p>
            <h3 className="font-display text-2xl font-semibold text-text-primary sm:text-3xl">
              Explore Tonight&apos;s Curated Menu
            </h3>
            <p className="text-sm text-text-secondary">
              Browse courses, dietary notes, and sommelier-recommended pairings.
            </p>
          </div>

          <Link href="/menu" className="w-full shrink-0 sm:w-auto">
            <Button size="lg" variant="primary" fullWidth>
              Explore Menu
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
