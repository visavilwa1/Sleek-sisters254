"use client";

export function NewsletterForm() {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        placeholder="your@email.com"
        required
        className={[
          "flex-1 h-11 rounded-[var(--radius-md)] px-4 text-sm",
          "bg-[var(--color-charcoal-800)] border border-[var(--color-charcoal-600)]",
          "text-white placeholder:text-[var(--color-charcoal-400)]",
          "focus:outline-none focus:ring-2 focus:ring-[var(--color-gold-400)] focus:border-transparent",
          "transition-all duration-200",
        ].join(" ")}
      />
      <button
        type="submit"
        className={[
          "h-11 px-6 rounded-[var(--radius-md)] font-medium text-sm tracking-wide",
          "bg-[var(--color-gold-500)] text-[var(--color-charcoal-900)]",
          "hover:bg-[var(--color-gold-400)] transition-colors duration-200",
          "whitespace-nowrap cursor-pointer",
        ].join(" ")}
      >
        Subscribe
      </button>
    </form>
  );
}
