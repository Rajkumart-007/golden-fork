"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Badge, Button, Card } from "@frontend/components/ui";
import { FEATURED_DISHES } from "@frontend/data/restaurant";
import { FeaturedDishModal } from "@frontend/features/customer/components/FeaturedDishModal";
import { STAGGER_DELAY_S } from "@frontend/utils/animations";
import type { FeaturedDish } from "@frontend/types/restaurant";

export function FeaturedDishesSection() {
  const [selectedDish, setSelectedDish] = useState<FeaturedDish | null>(null);

  return (
    <section
      id="featured-menu"
      className="border-b border-border-subtle bg-bg-secondary py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl space-y-3">
            <p className="text-label-uppercase text-accent">
              Chef&apos;s Selection
            </p>
            <h2 className="text-display-lg text-text-primary">
              Signature Creations
            </h2>
            <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
              A preview of three signature plates from our evening tasting menu,
              crafted with rare seasonal ingredients.
            </p>
          </div>

          <Link href="/menu" className="self-start md:self-auto">
            <Button variant="secondary" size="md">
              Explore Menu
            </Button>
          </Link>
        </div>

        {/* 3 Featured Dish Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {FEATURED_DISHES.map((dish, index) => (
            <Card
              key={dish.id}
              variant="default"
              padding="none"
              style={{ animationDelay: `${index * STAGGER_DELAY_S.relaxed}s` }}
              className="animate-fade-up group flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-border-accent hover:shadow-elevated"
            >
              {/* Dish Photography */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-bg-primary">
                <Image
                  src={dish.image}
                  alt={dish.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 360px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-surface-card via-transparent to-transparent opacity-80"
                />
                <div className="absolute left-3.5 top-3.5">
                  <Badge variant="accent" size="sm">
                    {dish.course}
                  </Badge>
                </div>
              </div>

              {/* Dish Content */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-semibold leading-snug text-text-primary transition-colors group-hover:text-accent-hover">
                      {dish.name}
                    </h3>
                    <span className="shrink-0 font-display text-xl font-semibold text-accent">
                      {dish.price}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-text-secondary sm:text-sm">
                    {dish.subtitle}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4">
                  <span className="text-xs text-text-muted">
                    {dish.dietaryTag ?? "Chef Signature"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedDish(dish)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-accent uppercase transition-colors hover:text-accent-hover"
                  >
                    <span>View Details</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <FeaturedDishModal
        dish={selectedDish}
        onClose={() => setSelectedDish(null)}
      />
    </section>
  );
}
