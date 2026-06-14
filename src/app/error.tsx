"use client";

import { useEffect } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error("[Sleek Sisters Error]", error);
  }, [error]);

  return (
    <div className="flex-1 flex items-center justify-center py-20">
      <Container size="sm">
        <div className="text-center space-y-4">
          <p className="text-[var(--color-gold-500)] text-xs uppercase tracking-[0.3em]">
            Something went wrong
          </p>
          <h1 className="font-serif text-4xl text-[var(--color-charcoal-900)]">
            Unexpected Error
          </h1>
          <p className="text-[var(--color-muted)]">
            {error.message || "An unexpected error occurred. Please try again."}
          </p>
          <Button onClick={reset} size="lg">
            Try Again
          </Button>
        </div>
      </Container>
    </div>
  );
}
