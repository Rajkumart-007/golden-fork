"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Badge, Button, Card, Input, Separator } from "@frontend/components/ui";
import { ADMIN_DEMO_CREDENTIALS } from "@frontend/data/admin";
import { RESTAURANT_INFO } from "@frontend/data/restaurant";
import { useAdminAuth } from "@frontend/features/admin/hooks/useAdminAuth";

export function AdminLoginView() {
  const router = useRouter();
  const { isHydrated, isAuthenticated, login } = useAdminAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (isHydrated && isAuthenticated) {
      router.replace("/admin");
    }
  }, [isHydrated, isAuthenticated, router]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");

    if (!email.trim()) {
      setErrorMessage("Please enter your admin email.");
      return;
    }
    if (!password) {
      setErrorMessage("Please enter your password.");
      return;
    }

    const ok = login(email, password, rememberMe);
    if (!ok) {
      setErrorMessage(
        "Invalid credentials. Please use the demo credentials shown below."
      );
      return;
    }

    router.replace("/admin");
  };

  const handleFillDemo = () => {
    setEmail(ADMIN_DEMO_CREDENTIALS.email);
    setPassword(ADMIN_DEMO_CREDENTIALS.password);
    setErrorMessage("");
  };

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-bg-primary px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="space-y-2 text-center">
          <div className="flex justify-center">
            <Badge variant="accent" size="sm">
              Demo Admin Portal
            </Badge>
          </div>
          <h1 className="font-display text-3xl font-semibold tracking-wider text-text-primary sm:text-4xl">
            {RESTAURANT_INFO.name}
          </h1>
          <p className="text-sm text-text-secondary">
            Sign in to manage the digital menu, tables, and demo settings.
          </p>
        </div>

        <Card variant="elevated" padding="lg" className="space-y-5">
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <Input
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@goldenfork.demo"
              autoComplete="email"
              required
            />

            <div className="space-y-1.5">
              <div className="relative">
                <Input
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  autoComplete="current-password"
                  className="pr-16"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-8 text-xs font-medium text-accent transition-colors hover:text-accent-hover"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-2.5 text-xs text-text-secondary">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 rounded border-border-default bg-bg-secondary accent-accent"
              />
              <span>Remember me on this browser</span>
            </label>

            {errorMessage ? (
              <p
                role="alert"
                className="rounded-md border border-error/40 bg-error-subtle px-3 py-2 text-xs text-error"
              >
                {errorMessage}
              </p>
            ) : null}

            <Button type="submit" variant="primary" size="lg" fullWidth>
              Sign In to Dashboard
            </Button>
          </form>

          <Separator variant="subtle" />

          {/* Demo Credentials Box */}
          <div className="space-y-2.5 rounded-lg border border-border-accent/40 bg-bg-secondary p-3.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-label-uppercase text-accent">
                Demo Credentials
              </span>
              <button
                type="button"
                onClick={handleFillDemo}
                className="font-medium text-accent-hover underline underline-offset-2 hover:text-text-primary"
              >
                Auto-fill
              </button>
            </div>
            <div className="space-y-1 text-text-secondary">
              <p>
                Email:{" "}
                <code className="text-text-primary">
                  {ADMIN_DEMO_CREDENTIALS.email}
                </code>
              </p>
              <p>
                Password:{" "}
                <code className="text-text-primary">
                  {ADMIN_DEMO_CREDENTIALS.password}
                </code>
              </p>
            </div>
          </div>
        </Card>

        <div className="text-center">
          <Link
            href="/"
            className="text-xs text-text-muted transition-colors hover:text-text-primary"
          >
            ← Return to Restaurant Landing
          </Link>
        </div>
      </div>
    </main>
  );
}
