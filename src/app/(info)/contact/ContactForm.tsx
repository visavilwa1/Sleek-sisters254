"use client";

import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

/**
 * Client-side contact form.
 * TODO: Submit via Supabase Edge Function or Resend API.
 */
export function ContactForm() {
  return (
    <div className="rounded-[var(--radius-xl)] bg-[var(--color-surface)] border border-[var(--color-border)] shadow-soft p-8 space-y-5">
      <h2 className="font-serif text-2xl text-[var(--color-charcoal-900)]">
        Send us a message
      </h2>
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div className="grid grid-cols-2 gap-4">
          <Input label="First name" placeholder="Amara" required />
          <Input label="Last name" placeholder="Wanjiku" required />
        </div>
        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          required
        />
        <Input label="Subject" placeholder="Order inquiry, product question…" />
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="message"
            className="text-sm font-medium text-[var(--color-charcoal-700)]"
          >
            Message
          </label>
          <textarea
            id="message"
            rows={5}
            placeholder="How can we help?"
            required
            className={[
              "w-full rounded-[var(--radius-md)] border border-[var(--color-border)]",
              "bg-[var(--color-surface)] px-3 py-2.5 text-sm",
              "text-[var(--color-foreground)] placeholder:text-[var(--color-muted)]",
              "focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-[var(--color-primary)]",
              "resize-none transition-colors duration-200",
            ].join(" ")}
          />
        </div>
        <Button type="submit" fullWidth size="lg">
          Send Message
        </Button>
      </form>
    </div>
  );
}
