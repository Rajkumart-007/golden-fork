import Link from "next/link";
import { Separator } from "@frontend/components/ui";
import { LANDING_NAV_LINKS, RESTAURANT_INFO } from "@frontend/data/restaurant";

export function RestaurantFooter() {
  return (
    <footer
      id="contact"
      className="border-t border-border-subtle bg-bg-secondary"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="space-y-3 md:col-span-4">
            <p className="text-label-uppercase text-accent">
              {RESTAURANT_INFO.established}
            </p>
            <h2 className="font-display text-2xl font-semibold tracking-wider text-text-primary">
              {RESTAURANT_INFO.name}
            </h2>
            <p className="max-w-xs text-sm leading-relaxed text-text-secondary">
              {RESTAURANT_INFO.tagline}. An intimate setting dedicated to
              seasonal provenance and unhurried hospitality.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#contact"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border-default text-text-secondary transition-colors hover:border-accent hover:text-accent-hover"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="#contact"
                aria-label="X"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border-default text-text-secondary transition-colors hover:border-accent hover:text-accent-hover"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 4l16 16" />
                  <path d="M20 4L4 20" />
                </svg>
              </a>
              <a
                href="#contact"
                aria-label="Reservations"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border-default text-text-secondary transition-colors hover:border-accent hover:text-accent-hover"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </a>
            </div>
          </div>

          {/* Address & Contact */}
          <div className="space-y-3 md:col-span-4">
            <p className="text-label-uppercase text-accent">Location & Contact</p>
            <p className="text-sm leading-relaxed text-text-secondary">
              {RESTAURANT_INFO.address}
            </p>
            <div className="space-y-1 text-sm text-text-secondary">
              <p>
                <span className="text-text-muted">Tel: </span>
                <a
                  href={`tel:${RESTAURANT_INFO.phone.replace(/[^+\d]/g, "")}`}
                  className="transition-colors hover:text-accent-hover"
                >
                  {RESTAURANT_INFO.phone}
                </a>
              </p>
              <p>
                <span className="text-text-muted">Email: </span>
                <a
                  href={`mailto:${RESTAURANT_INFO.email}`}
                  className="transition-colors hover:text-accent-hover"
                >
                  {RESTAURANT_INFO.email}
                </a>
              </p>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="space-y-3 md:col-span-4">
            <p className="text-label-uppercase text-accent">Opening Hours</p>
            <dl className="space-y-1.5 text-sm">
              {RESTAURANT_INFO.hours.map((row) => (
                <div
                  key={row.days}
                  className="flex items-center justify-between gap-4 border-b border-border-subtle pb-1.5 last:border-none last:pb-0"
                >
                  <dt className="text-text-secondary">{row.days}</dt>
                  <dd className="font-medium text-text-primary">{row.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <Separator className="my-10" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-text-muted sm:flex-row">
          <p>
            © 2026 {RESTAURANT_INFO.name}. Interactive QR Menu Demo.
          </p>
          <div className="flex items-center gap-5">
            {LANDING_NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-text-primary"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/menu"
              className="text-accent transition-colors hover:text-accent-hover"
            >
              Digital Menu
            </Link>
            <Link
              href="/admin/login"
              className="transition-colors hover:text-text-primary"
            >
              Admin Demo
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
