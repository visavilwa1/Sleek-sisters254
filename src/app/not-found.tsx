import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="bg-gradient-hero flex-1 flex items-center justify-center py-20">
      <Container size="sm">
        <div className="text-center space-y-5">
          <p className="text-[var(--color-gold-400)] text-xs uppercase tracking-[0.4em]">
            404 — Not Found
          </p>
          <h1 className="font-serif text-5xl md:text-6xl text-[var(--color-charcoal-900)]">
            Oops, Sister
          </h1>
          <p className="text-[var(--color-charcoal-500)] text-lg">
            We couldn&apos;t find what you were looking for.
            <br />
            Let&apos;s get you back to something beautiful.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Button asChild size="lg">
              <Link href="/">Back to Home</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/products">Shop All</Link>
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
