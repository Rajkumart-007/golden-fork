"use client";

import Image from "next/image";
import Link from "next/link";
import { Badge, Button, Modal, Separator } from "@frontend/components/ui";
import type { FeaturedDish } from "@frontend/types/restaurant";

export interface FeaturedDishModalProps {
  dish: FeaturedDish | null;
  onClose: () => void;
}

export function FeaturedDishModal({ dish, onClose }: FeaturedDishModalProps) {
  return (
    <Modal
      isOpen={Boolean(dish)}
      onClose={onClose}
      title={dish?.name}
      description={dish?.subtitle}
      size="md"
    >
      {dish ? (
        <div className="space-y-5">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-border-subtle bg-bg-secondary">
            <Image
              src={dish.image}
              alt={dish.imageAlt}
              fill
              sizes="(max-width: 640px) 100vw, 520px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Badge variant="accent">{dish.course}</Badge>
              {dish.dietaryTag ? (
                <Badge variant="outline">{dish.dietaryTag}</Badge>
              ) : null}
            </div>
            <span className="font-display text-2xl font-semibold text-accent-hover">
              {dish.price}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-text-secondary">
            {dish.description}
          </p>

          <Separator variant="subtle" />

          <div className="rounded-md border border-border-subtle bg-bg-secondary/70 p-3.5">
            <p className="text-label-uppercase text-accent">Tasting Notes</p>
            <p className="mt-1 text-xs leading-relaxed text-text-secondary">
              {dish.tastingNotes}
            </p>
          </div>

          <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
            <Button variant="ghost" onClick={onClose}>
              Close
            </Button>
            <Link href="/menu" className="w-full sm:w-auto">
              <Button variant="primary" fullWidth>
                Explore Full Menu
              </Button>
            </Link>
          </div>
        </div>
      ) : null}
    </Modal>
  );
}
