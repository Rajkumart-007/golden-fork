"use client";

import { useEffect, useRef, useState } from "react";
import { Badge, Button, IconButton } from "@frontend/components/ui";
import type { ModelViewerElement } from "@frontend/types/model-viewer";
import type { MenuItem } from "@frontend/types/menu";
import { ARUnsupportedState } from "./ARUnsupportedState";
import { ModelLoadingState } from "./ModelLoadingState";

const MODEL_VIEWER_SCRIPT_SRC =
  "https://ajax.googleapis.com/ajax/libs/model-viewer/3.5.0/model-viewer.min.js";

type ArSessionStatus =
  | "not-presenting"
  | "session-started"
  | "object-placed"
  | "failed";

interface IngredientHotspot {
  readonly id: string;
  readonly label: string;
  readonly position: string;
  readonly normal: string;
}

const PANEER_TIKKA_HOTSPOTS: ReadonlyArray<IngredientHotspot> = [
  {
    id: "hotspot-paneer",
    label: "Grilled Paneer",
    position: "-0.057 0.028 0.014",
    normal: "0 1 0",
  },
  {
    id: "hotspot-truffle",
    label: "Black Truffle",
    position: "-0.015 0.035 -0.016",
    normal: "0 1 0",
  },
  {
    id: "hotspot-pepper",
    label: "Red Bell Pepper",
    position: "-0.035 0.026 0.000",
    normal: "0 1 0",
  },
  {
    id: "hotspot-onion",
    label: "Purple Onion",
    position: "0.020 0.026 0.018",
    normal: "0 1 0",
  },
  {
    id: "hotspot-chutney",
    label: "Green Chutney",
    position: "0.048 0.008 0.048",
    normal: "0 1 0",
  },
];

export interface FoodModelViewerProps {
  item: MenuItem;
}

export function FoodModelViewer({ item }: FoodModelViewerProps) {
  const viewerRef = useRef<ModelViewerElement | null>(null);
  const [scriptReady, setScriptReady] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [canActivateAr, setCanActivateAr] = useState(false);
  const [isSecureOrigin, setIsSecureOrigin] = useState(true);
  const [isIosDevice, setIsIosDevice] = useState(false);
  const [arStatus, setArStatus] = useState<ArSessionStatus>("not-presenting");
  const [arError, setArError] = useState<string | null>(null);
  const [showCallouts, setShowCallouts] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [zoomDeg, setZoomDeg] = useState(32);

  const glbSrc = item.models?.glb;
  const usdzSrc = item.models?.usdz;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncTimer = window.setTimeout(() => {
      setPrefersReducedMotion(media.matches);
      setIsSecureOrigin(window.isSecureContext);
      setIsIosDevice(/iPad|iPhone|iPod/.test(navigator.userAgent));
    }, 0);

    return () => window.clearTimeout(syncTimer);
  }, []);

  useEffect(() => {
    if (!glbSrc) return;

    if (window.customElements.get("model-viewer")) {
      const readyTimer = window.setTimeout(() => setScriptReady(true), 0);
      return () => window.clearTimeout(readyTimer);
    }

    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${MODEL_VIEWER_SCRIPT_SRC}"]`
    );

    const handleLoad = () => setScriptReady(true);
    const handleError = () => {
      setHasError(true);
      setIsLoading(false);
    };

    if (existing) {
      existing.addEventListener("load", handleLoad);
      existing.addEventListener("error", handleError);
      return () => {
        existing.removeEventListener("load", handleLoad);
        existing.removeEventListener("error", handleError);
      };
    }

    const script = document.createElement("script");
    script.type = "module";
    script.src = MODEL_VIEWER_SCRIPT_SRC;
    script.addEventListener("load", handleLoad);
    script.addEventListener("error", handleError);
    document.head.appendChild(script);

    return () => {
      script.removeEventListener("load", handleLoad);
      script.removeEventListener("error", handleError);
    };
  }, [glbSrc]);

  useEffect(() => {
    const el = viewerRef.current;
    if (!el || !scriptReady || !glbSrc) return;

    const onModelLoad = () => {
      setIsLoading(false);
      setHasError(false);
      setCanActivateAr(Boolean(el.canActivateAR));
    };

    const onModelError = () => {
      setIsLoading(false);
      setHasError(true);
    };

    const onArStatus = (event: Event) => {
      const detail = (event as CustomEvent<{ status?: ArSessionStatus }>).detail;
      const nextStatus = detail?.status ?? "not-presenting";
      setArStatus(nextStatus);
      if (nextStatus === "failed") {
        setArError(
          "AR session unavailable. Ensure camera permission is granted and you are using HTTPS on an AR-supported mobile device."
        );
      } else if (nextStatus === "session-started" || nextStatus === "object-placed") {
        setArError(null);
      }
    };

    el.addEventListener("load", onModelLoad);
    el.addEventListener("error", onModelError);
    el.addEventListener("ar-status", onArStatus);

    return () => {
      el.removeEventListener("load", onModelLoad);
      el.removeEventListener("error", onModelError);
      el.removeEventListener("ar-status", onArStatus);
    };
  }, [scriptReady, glbSrc]);

  if (!glbSrc) {
    return (
      <ARUnsupportedState
        variant="model-unavailable"
        dishName={item.name}
        fallbackImage={item.image}
        fallbackImageAlt={item.imageAlt}
      />
    );
  }

  if (hasError) {
    return (
      <ARUnsupportedState
        variant="model-error"
        dishName={item.name}
        fallbackImage={item.image}
        fallbackImageAlt={item.imageAlt}
      />
    );
  }

  const applyZoom = (nextDeg: number) => {
    const clamped = Math.min(55, Math.max(18, nextDeg));
    setZoomDeg(clamped);
    if (viewerRef.current) {
      viewerRef.current.fieldOfView = `${clamped}deg`;
    }
  };

  const handleResetView = () => {
    setZoomDeg(32);
    if (viewerRef.current) {
      viewerRef.current.cameraOrbit = "0deg 75deg 105%";
      viewerRef.current.fieldOfView = "32deg";
    }
  };

  const handleLaunchAr = async () => {
    if (!viewerRef.current?.activateAR || !canActivateAr) return;
    setArError(null);
    try {
      await viewerRef.current.activateAR();
    } catch {
      setArError(
        "Camera permission was denied or AR could not start on this browser."
      );
    }
  };

  const arStatusBanner =
    arStatus === "session-started"
      ? "Move your phone slowly to detect a flat table surface..."
      : arStatus === "object-placed"
        ? "Dish placed on your table. Drag to reposition or pinch to scale."
        : null;

  const hotspots =
    item.id === "truffle-paneer-tikka" ? PANEER_TIKKA_HOTSPOTS : [];

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-border-default bg-bg-secondary">
      {isLoading ? <ModelLoadingState dishName={item.name} /> : null}

      <div className="relative min-h-[340px] flex-1 sm:min-h-[440px]">
        {scriptReady ? (
          <model-viewer
            ref={viewerRef}
            src={glbSrc}
            ios-src={usdzSrc}
            poster={item.image}
            alt={`Interactive 3D model of ${item.name}`}
            ar
            ar-modes="webxr scene-viewer quick-look"
            ar-placement="floor"
            ar-scale="auto"
            xr-environment
            camera-controls
            auto-rotate={!prefersReducedMotion ? true : undefined}
            shadow-intensity="1"
            touch-action="pan-y"
            loading="eager"
            className="h-full w-full"
            style={{ width: "100%", height: "100%", backgroundColor: "#151515" }}
          >
            {showCallouts
              ? hotspots.map((spot) => (
                  <button
                    key={spot.id}
                    slot={spot.id}
                    type="button"
                    data-position={spot.position}
                    data-normal={spot.normal}
                    className="ar-hotspot"
                  >
                    <span className="ar-hotspot-dot" aria-hidden="true" />
                    <span>{spot.label}</span>
                  </button>
                ))
              : null}
          </model-viewer>
        ) : null}

        {/* Top-Left Live AR Guidance / Status Badge */}
        {!isLoading && arStatusBanner ? (
          <div className="pointer-events-none absolute left-3 top-3 z-20 max-w-[75%]">
            <Badge variant="accent" size="sm" className="bg-bg-primary/90 backdrop-blur-md">
              {arStatusBanner}
            </Badge>
          </div>
        ) : null}

        {/* Top-Right Interactive 3D & Callout Controls */}
        {!isLoading ? (
          <div className="absolute right-3 top-3 z-20 flex items-center gap-1.5 rounded-full border border-border-default bg-bg-primary/85 p-1 backdrop-blur-md">
            {hotspots.length > 0 ? (
              <button
                type="button"
                onClick={() => setShowCallouts((prev) => !prev)}
                aria-pressed={showCallouts}
                className="rounded-full px-2.5 py-1 text-[11px] font-medium text-accent-hover transition-colors hover:bg-surface-elevated"
              >
                {showCallouts ? "Hide Labels" : "Labels"}
              </button>
            ) : null}
            <IconButton
              aria-label="Zoom in 3D model"
              size="sm"
              variant="ghost"
              onClick={() => applyZoom(zoomDeg - 5)}
            >
              <span aria-hidden="true" className="text-base font-semibold">
                +
              </span>
            </IconButton>
            <IconButton
              aria-label="Zoom out 3D model"
              size="sm"
              variant="ghost"
              onClick={() => applyZoom(zoomDeg + 5)}
            >
              <span aria-hidden="true" className="text-base font-semibold">
                −
              </span>
            </IconButton>
            <IconButton
              aria-label="Reset 3D camera view"
              size="sm"
              variant="ghost"
              onClick={handleResetView}
            >
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                <path d="M3 3v5h5" />
              </svg>
            </IconButton>
          </div>
        ) : null}
      </div>

      {/* AR Action / Secure Context / Fallback Bar */}
      {!isLoading ? (
        <div className="space-y-2.5 border-t border-border-subtle bg-bg-primary/90 p-3.5 sm:p-4">
          {!isSecureOrigin ? (
            <div
              role="note"
              className="rounded-lg border border-border-accent/45 bg-accent-subtle px-3 py-2 text-xs text-accent-hover"
            >
              HTTPS is required for mobile AR camera &amp; surface detection.
              You are currently viewing over HTTP; explore the 3D dish above or
              open via an HTTPS URL.
            </div>
          ) : null}

          {arError ? (
            <div
              role="alert"
              className="rounded-lg border border-error/40 bg-error-subtle px-3 py-2 text-xs text-error"
            >
              {arError}
            </div>
          ) : null}

          {canActivateAr ? (
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-0.5 text-xs text-text-secondary">
                <p>
                  {isIosDevice
                    ? "Opens iOS AR Quick Look camera to place this dish on your table."
                    : "Requests camera permission to detect your table surface and place the dish."}
                </p>
              </div>
              <Button
                variant="primary"
                size="md"
                onClick={() => void handleLaunchAr()}
                className="shrink-0"
              >
                View on Your Table (AR)
              </Button>
            </div>
          ) : (
            <ARUnsupportedState variant="ar-unsupported" />
          )}
        </div>
      ) : null}
    </div>
  );
}
