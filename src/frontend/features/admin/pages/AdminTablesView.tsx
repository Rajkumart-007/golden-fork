"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import { Badge, Button, Card, Input, Toggle } from "@frontend/components/ui";
import { useRestaurantDemo } from "@frontend/context/RestaurantDemoContext";
import type { TableAvailability } from "@frontend/types/admin";

const AVAILABILITY_OPTIONS: ReadonlyArray<TableAvailability> = [
  "Available",
  "Occupied",
  "Reserved",
];

const AVAILABILITY_BADGE: Record<
  TableAvailability,
  "success" | "accent" | "outline"
> = {
  Available: "success",
  Occupied: "accent",
  Reserved: "outline",
};

async function createLabeledQrPng(
  url: string,
  tableNumber: number,
  restaurantName: string
): Promise<string> {
  const qrDataUrl = await QRCode.toDataURL(url, {
    width: 260,
    margin: 2,
    color: {
      dark: "#101010",
      light: "#F5F0E8",
    },
  });

  const canvas = document.createElement("canvas");
  canvas.width = 340;
  canvas.height = 420;
  const ctx = canvas.getContext("2d");
  if (!ctx) return qrDataUrl;

  // Dark luxury card background
  ctx.fillStyle = "#101010";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle gold frame
  ctx.strokeStyle = "#C9A66B";
  ctx.lineWidth = 2;
  ctx.strokeRect(12, 12, canvas.width - 24, canvas.height - 24);

  // Brand header
  ctx.fillStyle = "#C9A66B";
  ctx.font = "600 13px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(restaurantName.toUpperCase(), canvas.width / 2, 42);

  // Table label
  const tableLabel = `TABLE ${String(tableNumber).padStart(2, "0")}`;
  ctx.fillStyle = "#F5F0E8";
  ctx.font = "700 24px serif";
  ctx.fillText(tableLabel, canvas.width / 2, 72);

  // Draw QR image
  const img = new Image();
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error("QR image load failed"));
    img.src = qrDataUrl;
  });

  const qrSize = 244;
  const qrX = (canvas.width - qrSize) / 2;
  const qrY = 92;
  ctx.drawImage(img, qrX, qrY, qrSize, qrSize);

  // Scan instruction & URL
  ctx.fillStyle = "#A6A098";
  ctx.font = "500 12px sans-serif";
  ctx.fillText("Scan to view menu & order", canvas.width / 2, 366);

  ctx.fillStyle = "#716D67";
  ctx.font = "400 10px monospace";
  const shortUrl = url.length > 44 ? `${url.slice(0, 41)}...` : url;
  ctx.fillText(shortUrl, canvas.width / 2, 390);

  return canvas.toDataURL("image/png");
}

export function AdminTablesView() {
  const { tables, settings, toggleTableActive, updateTableAvailability } =
    useRestaurantDemo();
  const [qrImages, setQrImages] = useState<Record<number, string>>({});
  const [defaultOrigin, setDefaultOrigin] = useState("");
  const [baseUrl, setBaseUrl] = useState("");
  const [copiedTable, setCopiedTable] = useState<number | null>(null);
  const [isDownloadingAll, setIsDownloadingAll] = useState(false);

  useEffect(() => {
    const origin = window.location.origin;
    const timer = window.setTimeout(() => {
      setDefaultOrigin(origin);
      setBaseUrl((prev) => prev || origin);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const normalizedBaseUrl = (baseUrl.trim() || defaultOrigin).replace(
    /\/+$/,
    ""
  );

  useEffect(() => {
    if (!normalizedBaseUrl) return;
    let cancelled = false;

    Promise.all(
      tables.map(async (t) => {
        const url = `${normalizedBaseUrl}/menu?table=${t.tableNumber}`;
        const dataUrl = await createLabeledQrPng(
          url,
          t.tableNumber,
          settings.name
        );
        return [t.tableNumber, dataUrl] as const;
      })
    )
      .then((entries) => {
        if (cancelled) return;
        setQrImages(Object.fromEntries(entries));
      })
      .catch(() => {
        // Ignore QR generation errors
      });

    return () => {
      cancelled = true;
    };
  }, [tables, normalizedBaseUrl, settings.name]);

  const getTableUrl = (tableNumber: number) => {
    const relativePath = `/menu?table=${tableNumber}`;
    return normalizedBaseUrl
      ? `${normalizedBaseUrl}${relativePath}`
      : relativePath;
  };

  const handleCopyUrl = async (tableNumber: number) => {
    const fullUrl = getTableUrl(tableNumber);
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopiedTable(tableNumber);
      window.setTimeout(() => setCopiedTable(null), 1800);
    } catch {
      // Ignore clipboard errors
    }
  };

  const handleDownloadQr = (tableNumber: number) => {
    const dataUrl = qrImages[tableNumber];
    if (!dataUrl) return;
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = `golden-fork-table-${tableNumber}-qr.png`;
    link.click();
  };

  const handleDownloadAll = () => {
    if (isDownloadingAll) return;
    setIsDownloadingAll(true);

    tables.forEach((table, idx) => {
      window.setTimeout(() => {
        handleDownloadQr(table.tableNumber);
        if (idx === tables.length - 1) {
          setIsDownloadingAll(false);
        }
      }, idx * 180);
    });
  };

  const handlePrintAll = () => {
    const cardsHtml = tables
      .map((table) => {
        const imgSrc = qrImages[table.tableNumber] ?? "";
        const url = getTableUrl(table.tableNumber);
        return `
          <div class="qr-card">
            <img src="${imgSrc}" alt="Table ${table.tableNumber} QR" />
            <p class="url">${url}</p>
          </div>
        `;
      })
      .join("");

    const printWin = window.open("", "_blank", "width=900,height=700");
    if (!printWin) {
      window.print();
      return;
    }

    printWin.document.write(`
      <!doctype html>
      <html>
        <head>
          <title>${settings.name} — Table QR Codes (1–5)</title>
          <style>
            * { box-sizing: border-box; }
            body {
              margin: 24px;
              font-family: system-ui, -apple-system, sans-serif;
              background: #ffffff;
              color: #101010;
            }
            h1 {
              margin: 0 0 6px;
              font-size: 22px;
              letter-spacing: 0.08em;
              text-transform: uppercase;
            }
            p.subtitle {
              margin: 0 0 20px;
              font-size: 12px;
              color: #555;
            }
            .grid {
              display: grid;
              grid-template-columns: repeat(3, 1fr);
              gap: 18px;
            }
            .qr-card {
              border: 1px solid #d4c4a8;
              border-radius: 10px;
              padding: 10px;
              text-align: center;
              break-inside: avoid;
            }
            .qr-card img {
              width: 100%;
              max-width: 240px;
              height: auto;
              border-radius: 6px;
            }
            .url {
              margin: 8px 0 0;
              font-size: 10px;
              color: #444;
              word-break: break-all;
            }
            @media print {
              body { margin: 12px; }
              .grid { grid-template-columns: repeat(2, 1fr); gap: 14px; }
            }
          </style>
        </head>
        <body>
          <h1>${settings.name} — Table QR Codes</h1>
          <p class="subtitle">Tables 01–05 · Base URL: ${normalizedBaseUrl}</p>
          <div class="grid">${cardsHtml}</div>
          <script>
            window.onload = function () {
              window.print();
            };
          </script>
        </body>
      </html>
    `);
    printWin.document.close();
  };

  const allReady = tables.every((t) => Boolean(qrImages[t.tableNumber]));

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <p className="text-label-uppercase text-accent">QR Dining</p>
          <h1 className="text-display-lg text-text-primary">
            Tables &amp; QR Codes
          </h1>
          <p className="text-xs text-text-secondary sm:text-sm">
            Client-side QR codes linking directly to{" "}
            <code className="text-accent-hover">/menu?table=1</code> through{" "}
            <code className="text-accent-hover">/menu?table=5</code>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            disabled={!allReady || isDownloadingAll}
            onClick={handleDownloadAll}
          >
            {isDownloadingAll ? "Downloading..." : "Download All 5 PNGs"}
          </Button>
          <Button
            variant="primary"
            size="sm"
            disabled={!allReady}
            onClick={handlePrintAll}
          >
            Print All / Save PDF
          </Button>
        </div>
      </div>

      {/* Configurable QR Base URL (for Cloudflare Tunnel or LAN) */}
      <Card variant="default" padding="md" className="space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <Input
            label="QR Base URL (Defaults to Current Origin — Paste Cloudflare Tunnel URL for Mobile Scanning)"
            value={baseUrl}
            onChange={(e) => setBaseUrl(e.target.value)}
            placeholder="https://your-tunnel.trycloudflare.com"
            containerClassName="flex-1"
          />
          {defaultOrigin && baseUrl !== defaultOrigin ? (
            <Button
              variant="ghost"
              size="md"
              onClick={() => setBaseUrl(defaultOrigin)}
              className="shrink-0"
            >
              Use Current Origin
            </Button>
          ) : null}
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {tables.map((table) => {
          const menuPath = `/menu?table=${table.tableNumber}`;
          const qrDataUrl = qrImages[table.tableNumber];
          const isCopied = copiedTable === table.tableNumber;

          return (
            <Card
              key={table.id}
              variant="default"
              padding="md"
              className="flex flex-col justify-between gap-4"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-text-primary">
                      Table {String(table.tableNumber).padStart(2, "0")}
                    </h2>
                    <p className="text-xs text-text-muted">
                      {table.seats} Seats
                    </p>
                  </div>
                  <Badge
                    variant={AVAILABILITY_BADGE[table.availability]}
                    size="sm"
                  >
                    {table.availability}
                  </Badge>
                </div>

                {/* Labeled QR Preview */}
                <div className="flex flex-col items-center justify-center rounded-lg border border-border-subtle bg-bg-secondary p-4">
                  {qrDataUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={qrDataUrl}
                      alt={`QR code for Table ${table.tableNumber}`}
                      className="h-44 w-auto rounded-md"
                    />
                  ) : (
                    <div className="flex h-44 w-36 items-center justify-center rounded-md bg-surface-elevated text-xs text-text-muted">
                      Generating QR...
                    </div>
                  )}
                  <Link
                    href={menuPath}
                    className="mt-2.5 text-xs font-medium text-accent transition-colors hover:text-accent-hover"
                  >
                    {menuPath} ↗
                  </Link>
                </div>

                {/* Controls */}
                <div className="space-y-3">
                  <Toggle
                    checked={table.isActive}
                    onChange={() => toggleTableActive(table.id)}
                    label={table.isActive ? "Table Active" : "Table Inactive"}
                  />

                  <label className="flex items-center justify-between gap-3 text-xs text-text-secondary">
                    <span>Availability</span>
                    <select
                      value={table.availability}
                      onChange={(e) =>
                        updateTableAvailability(
                          table.id,
                          e.target.value as TableAvailability
                        )
                      }
                      aria-label={`Availability for Table ${table.tableNumber}`}
                      className="h-9 rounded-md border border-border-default bg-bg-secondary px-2.5 text-xs text-text-primary focus:border-accent focus:outline-none"
                    >
                      {AVAILABILITY_OPTIONS.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-2 gap-2 border-t border-border-subtle pt-3">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => void handleCopyUrl(table.tableNumber)}
                >
                  {isCopied ? "Copied ✓" : "Copy URL"}
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  disabled={!qrDataUrl}
                  onClick={() => handleDownloadQr(table.tableNumber)}
                >
                  Download QR
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
