export interface NavLinkItem {
  readonly label: string;
  readonly href: string;
}

export interface FeaturedDish {
  readonly id: string;
  readonly name: string;
  readonly subtitle: string;
  readonly course: string;
  readonly price: string;
  readonly description: string;
  readonly tastingNotes: string;
  readonly dietaryTag?: string;
  readonly image: string;
  readonly imageAlt: string;
}

export interface ExperiencePillar {
  readonly id: string;
  readonly title: string;
  readonly eyebrow: string;
  readonly description: string;
}

export interface RestaurantInfo {
  readonly name: string;
  readonly tagline: string;
  readonly established: string;
  readonly address: string;
  readonly phone: string;
  readonly email: string;
  readonly hours: ReadonlyArray<{
    readonly days: string;
    readonly time: string;
  }>;
}
