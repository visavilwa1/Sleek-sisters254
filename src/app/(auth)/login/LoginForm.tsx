"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Divider } from "@/components/ui/Divider";
import { Logo } from "@/components/ui/Logo";

/**
 * Client-side login form.
 * TODO: Connect to Supabase auth (signInWithPassword / signInWithOtp).
 */
export function LoginForm() {
  return (
    <div className="mx-auto max-w-md rounded-[var(--radius-xl)] bg-[var(--color-surface)] shadow-card p-8 space-y-6">
      <div className="text-center space-y-2">
        <Logo size="md" href="/" />
        <p className="text-sm text-[var(--color-muted)] pt-2">
          Welcome back, Sister ✦
        </p>
      </div>

      <Divider variant="gold" />

      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <Input
          label="Email address"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          required
        />
        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          autoComplete="current-password"
          required
        />

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="rounded accent-[var(--color-primary)]" />
            <span className="text-[var(--color-charcoal-600)]">Remember me</span>
          </label>
          <Link
            href="/forgot-password"
            className="text-[var(--color-primary)] hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        <Button type="submit" fullWidth size="lg">
          Sign In
        </Button>
      </form>

      <Divider label="or" />

      <Button variant="outline" fullWidth size="md">
        Continue with Magic Link
      </Button>

      <p className="text-center text-sm text-[var(--color-muted)]">
        New to Sleek Sisters?{" "}
        <Link
          href="/register"
          className="text-[var(--color-primary)] font-medium hover:underline"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}
