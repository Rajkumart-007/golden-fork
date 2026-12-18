"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  Badge,
  Button,
  Card,
  Input,
  Separator,
  Toggle,
} from "@frontend/components/ui";
import { useRestaurantDemo } from "@frontend/context/RestaurantDemoContext";
import { AdminConfirmModal } from "@frontend/features/admin/components/AdminConfirmModal";
import type { RestaurantSettings } from "@frontend/types/admin";

function SettingsForm({
  initialSettings,
  onSave,
}: {
  initialSettings: RestaurantSettings;
  onSave: (next: RestaurantSettings) => void;
}) {
  const [name, setName] = useState(initialSettings.name);
  const [logoUrl, setLogoUrl] = useState(initialSettings.logoUrl);
  const [phone, setPhone] = useState(initialSettings.phone);
  const [email, setEmail] = useState(initialSettings.email);
  const [address, setAddress] = useState(initialSettings.address);
  const [openingTime, setOpeningTime] = useState(initialSettings.openingTime);
  const [closingTime, setClosingTime] = useState(initialSettings.closingTime);
  const [isOpen, setIsOpen] = useState(initialSettings.isOpen);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleLogoUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setLogoUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSave({
      name: name.trim() || initialSettings.name,
      logoUrl: logoUrl.trim() || initialSettings.logoUrl,
      phone: phone.trim(),
      email: email.trim(),
      address: address.trim(),
      openingTime,
      closingTime,
      isOpen,
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card variant="default" padding="lg" className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-label-uppercase text-accent">Live Status</p>
            <h2 className="font-display text-2xl font-semibold text-text-primary">
              Service Availability
            </h2>
          </div>
          <Badge variant={isOpen ? "success" : "error"} size="md">
            {isOpen ? "Currently Open" : "Currently Closed"}
          </Badge>
        </div>

        <div className="rounded-lg border border-border-subtle bg-bg-secondary/70 p-4">
          <Toggle
            checked={isOpen}
            onChange={(next) => {
              setIsOpen(next);
              onSave({
                name: name.trim() || initialSettings.name,
                logoUrl: logoUrl.trim() || initialSettings.logoUrl,
                phone: phone.trim(),
                email: email.trim(),
                address: address.trim(),
                openingTime,
                closingTime,
                isOpen: next,
              });
            }}
            label="Restaurant Open for Ordering"
            description="When disabled, the customer menu remains viewable, but add-to-cart and ordering actions are disabled."
          />
        </div>

        <Separator variant="subtle" />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Restaurant Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Input
            label="Contact Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <Input
            label="Contact Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            label="Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Opening Time"
            type="time"
            value={openingTime}
            onChange={(e) => setOpeningTime(e.target.value)}
          />
          <Input
            label="Closing Time"
            type="time"
            value={closingTime}
            onChange={(e) => setClosingTime(e.target.value)}
          />
        </div>

        {/* Logo Preview */}
        <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
          <div className="flex items-center gap-4 sm:col-span-5">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-border-default bg-bg-secondary">
              {logoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={logoUrl}
                  alt="Restaurant logo preview"
                  className="h-full w-full object-cover"
                />
              ) : null}
            </div>
            <div className="text-xs text-text-secondary">
              <p className="font-medium text-text-primary">Logo Preview</p>
              <p className="text-text-muted">Stored locally in browser</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:col-span-7 sm:grid-cols-2">
            <Input
              label="Logo Image Path"
              value={logoUrl}
              onChange={(e) => setLogoUrl(e.target.value)}
            />
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium tracking-wide text-text-secondary">
                Upload Local Logo
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                className="h-11 rounded-md border border-border-default bg-bg-secondary px-3 py-2 text-xs text-text-secondary file:mr-2 file:rounded file:border-0 file:bg-accent-subtle file:px-2 file:py-1 file:text-xs file:text-accent-hover"
              />
            </label>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          {savedNotice ? (
            <span role="status" className="text-xs font-medium text-success">
              Demo settings saved locally ✓
            </span>
          ) : (
            <span className="text-xs text-text-muted">
              Changes reflect immediately on /menu.
            </span>
          )}

          <Button type="submit" variant="primary" size="md">
            Save Demo Settings
          </Button>
        </div>
      </Card>
    </form>
  );
}

export function AdminSettingsView() {
  const { isHydrated, settings, updateSettings, resetDemoData } =
    useRestaurantDemo();
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [resetDoneNotice, setResetDoneNotice] = useState(false);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <p className="text-label-uppercase text-accent">Configuration</p>
        <h1 className="text-display-lg text-text-primary">
          Restaurant Settings
        </h1>
        <p className="text-xs text-text-secondary sm:text-sm">
          Update branding, hours, and open/closed status for the client demo.
        </p>
      </div>

      {isHydrated ? (
        <SettingsForm
          key={JSON.stringify(settings)}
          initialSettings={settings}
          onSave={updateSettings}
        />
      ) : null}

      {/* Demo Reset Section */}
      <Card variant="outlined" padding="lg" className="space-y-4">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="text-label-uppercase text-accent">Client Demo</p>
            <h2 className="font-display text-2xl font-semibold text-text-primary">
              Reset Demo Data
            </h2>
            <p className="text-xs text-text-secondary sm:text-sm">
              Restore menu items, categories, mock orders, tables, and settings
              to their initial sample state.
            </p>
          </div>

          <Button
            variant="danger"
            size="md"
            onClick={() => setIsResetModalOpen(true)}
            className="shrink-0"
          >
            Reset Demo State
          </Button>
        </div>

        {resetDoneNotice ? (
          <p role="status" className="text-xs font-medium text-success">
            Demo store reset to initial sample data ✓
          </p>
        ) : null}
      </Card>

      <AdminConfirmModal
        isOpen={isResetModalOpen}
        onClose={() => setIsResetModalOpen(false)}
        onConfirm={() => {
          resetDemoData();
          setResetDoneNotice(true);
          window.setTimeout(() => setResetDoneNotice(false), 3000);
        }}
        title="Reset Demo Data"
        description="This will restore all demo orders, menu edits, categories, tables, and restaurant settings to their initial sample data without affecting unrelated browser storage."
        confirmLabel="Reset Demo Data"
      />
    </div>
  );
}
