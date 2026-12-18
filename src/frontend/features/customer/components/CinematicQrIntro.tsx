"use client";

import { cn } from "@frontend/utils/cn";
import { useIntroSequence } from "@frontend/features/customer/hooks/useIntroSequence";

const QR_MATRIX_MODULES: ReadonlyArray<readonly [number, number, number, number]> =
  [
    // Top-left finder
    [2, 2, 7, 7],
    // Top-right finder
    [15, 2, 7, 7],
    // Bottom-left finder
    [2, 15, 7, 7],
    // Decorative timing & data modules
    [10, 3, 1, 1],
    [12, 3, 2, 1],
    [11, 5, 2, 2],
    [10, 8, 1, 2],
    [12, 9, 2, 1],
    [3, 10, 2, 1],
    [6, 10, 2, 2],
    [10, 11, 3, 2],
    [14, 11, 2, 1],
    [18, 10, 3, 1],
    [16, 12, 2, 2],
    [20, 12, 2, 2],
    [10, 15, 2, 2],
    [13, 14, 2, 2],
    [16, 16, 3, 2],
    [20, 16, 2, 3],
    [11, 19, 2, 2],
    [14, 19, 3, 2],
    [18, 20, 3, 2],
  ];

export interface CinematicQrIntroProps {
  tableNumber?: number | null;
}

export function CinematicQrIntro({ tableNumber = null }: CinematicQrIntroProps) {
  const { phase, isVisible, skipIntro } = useIntroSequence();

  if (!isVisible) return null;

  const showGlow = phase !== "dark";
  const showQr =
    phase === "reveal" ||
    phase === "scan" ||
    phase === "success" ||
    phase === "exit";
  const isScanning = phase === "scan";
  const cornersLit =
    phase === "scan" || phase === "success" || phase === "exit";
  const isSuccess = phase === "success" || phase === "exit";
  const isExiting = phase === "exit";

  return (
    <div
      role="region"
      aria-label="Welcome intro"
      className={cn(
        "fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#090909] px-6 transition-all duration-500 ease-out",
        isExiting ? "pointer-events-none opacity-0 scale-[1.02]" : "opacity-100 scale-100"
      )}
    >
      {/* Warm golden ambient radial light */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute h-80 w-80 rounded-full bg-accent/15 blur-3xl transition-opacity duration-700 sm:h-[26rem] sm:w-[26rem]",
          showGlow ? "opacity-100" : "opacity-0"
        )}
      />

      {/* Center QR Stage */}
      <div className="relative flex flex-col items-center">
        <div
          className={cn(
            "relative flex h-52 w-52 items-center justify-center rounded-2xl border bg-bg-secondary/90 p-5 shadow-elevated transition-all duration-500 sm:h-60 sm:w-60",
            showQr ? "opacity-100 scale-100" : "opacity-0 scale-95",
            isSuccess ? "border-accent/70" : "border-border-subtle"
          )}
        >
          {/* Four illuminating QR corner brackets */}
          <span
            aria-hidden="true"
            className={cn(
              "absolute -left-px -top-px h-6 w-6 rounded-tl-2xl border-l-2 border-t-2 transition-colors duration-300",
              cornersLit ? "border-accent-hover" : "border-border-strong"
            )}
          />
          <span
            aria-hidden="true"
            className={cn(
              "absolute -right-px -top-px h-6 w-6 rounded-tr-2xl border-r-2 border-t-2 transition-colors duration-300",
              cornersLit ? "border-accent-hover" : "border-border-strong"
            )}
          />
          <span
            aria-hidden="true"
            className={cn(
              "absolute -bottom-px -left-px h-6 w-6 rounded-bl-2xl border-b-2 border-l-2 transition-colors duration-300",
              cornersLit ? "border-accent-hover" : "border-border-strong"
            )}
          />
          <span
            aria-hidden="true"
            className={cn(
              "absolute -bottom-px -right-px h-6 w-6 rounded-br-2xl border-b-2 border-r-2 transition-colors duration-300",
              cornersLit ? "border-accent-hover" : "border-border-strong"
            )}
          />

          {/* Editorial QR Illustration */}
          <svg
            viewBox="0 0 24 24"
            className={cn(
              "h-full w-full transition-opacity duration-500",
              isSuccess ? "opacity-30" : "opacity-90"
            )}
            fill="none"
            aria-hidden="true"
          >
            {QR_MATRIX_MODULES.map(([x, y, w, h], idx) => {
              const isFinder = w === 7 && h === 7;
              if (isFinder) {
                return (
                  <g key={idx}>
                    <rect
                      x={x}
                      y={y}
                      width={w}
                      height={h}
                      rx={1}
                      stroke="#C9A66B"
                      strokeWidth="1.2"
                    />
                    <rect
                      x={x + 2}
                      y={y + 2}
                      width={3}
                      height={3}
                      rx={0.5}
                      fill="#E5C991"
                    />
                  </g>
                );
              }
              return (
                <rect
                  key={idx}
                  x={x}
                  y={y}
                  width={w}
                  height={h}
                  rx={0.35}
                  fill="#F5F0E8"
                  fillOpacity={0.82}
                />
              );
            })}
          </svg>

          {/* Golden Scanning Laser */}
          {isScanning ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 overflow-hidden rounded-lg"
            >
              <div className="animate-qr-laser h-full w-full">
                <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-accent-hover to-transparent shadow-[0_0_16px_rgba(229,201,145,0.75)]" />
                <div className="h-10 w-full bg-gradient-to-b from-accent/20 to-transparent" />
              </div>
            </div>
          ) : null}

          {/* Subtle Success Confirmation */}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 transition-all duration-300",
              isSuccess ? "opacity-100 scale-100" : "opacity-0 scale-90"
            )}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-accent bg-accent-subtle text-accent-hover">
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <span className="text-label-uppercase text-accent-hover">
              {tableNumber !== null
                ? `Table ${String(tableNumber).padStart(2, "0")} Ready`
                : "Table Ready"}
            </span>
          </div>
        </div>

        {/* Brand Caption */}
        <div
          className={cn(
            "mt-7 text-center transition-all duration-500",
            showGlow ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
          )}
        >
          <p className="text-label-uppercase text-accent">
            {tableNumber !== null
              ? `Table ${String(tableNumber).padStart(2, "0")} · Digital Concierge`
              : "Digital Concierge"}
          </p>
          <p className="mt-1.5 font-display text-2xl tracking-wide text-text-primary sm:text-3xl">
            THE GOLDEN FORK
          </p>
        </div>
      </div>

      {/* Skip Intro Action */}
      <button
        type="button"
        onClick={skipIntro}
        className="mt-10 inline-flex items-center gap-2 rounded-full border border-border-default bg-surface-card/70 px-4 py-2 text-xs font-medium tracking-widest text-text-secondary uppercase transition-colors hover:border-accent/60 hover:text-text-primary"
      >
        <span>Skip Intro</span>
        <span aria-hidden="true">→</span>
      </button>
    </div>
  );
}
