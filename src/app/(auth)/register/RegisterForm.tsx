"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Divider } from "@/components/ui/Divider";
import { Logo } from "@/components/ui/Logo";

/**
 * Client-side registration form.
 * TODO: Connect to Supabase auth signUp + insert profile row.
 */
export function RegisterForm() {
  return (
    <div className="mx-auto max-w-md rounded-[var(--radius-xl)] bg-[var(--color-surface)] shadow-card p-8 space-y-6">
      <div className="text-center space-y-2">
        <Logo size="md" href="/" />
        <p className="text-sm text-[var(--color-muted)] pt-2">
          Join the Sisterhood ✦
        </p>
      </div>

      <Divider variant="gold" />

      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div className="grid grid-cols-2 gap-3">
          <Input label="First name" placeholder="Amara" autoComplete="given-name" required />
          <Input label="Last name" placeholder="Wanjiku" autoComplete="family-name" required />
        </div>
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
          placeholder="Min. 8 characters"
          autoComplete="new-password"
          hint="Use 8+ characters with a mix of letters and numbers."
          required
        />

        <Button type="submit" fullWidth size="lg">
          Create Account
        </Button>

        <p className="text-center text-xs text-[var(--color-muted)]">
          By joining you agree to our{" "}
          <Link href="/terms" className="underline hover:text-[var(--color-primary)]">
            Terms
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="underline hover:text-[var(--color-primary)]">
            Privacy Policy
          </Link>
          .
        </p>
      </form>

      <Divider />

      <p className="text-center text-sm text-[var(--color-muted)]">
        Already have an account?{" "}
        <Link
          href="/login"
          className="text-[var(--color-primary)] font-medium hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
