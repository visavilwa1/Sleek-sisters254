export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="flex-1 flex items-center justify-center py-20"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 rounded-full border-2 border-[var(--color-blush-200)] border-t-[var(--color-primary)] animate-spin" />
        <p className="text-sm text-[var(--color-muted)] tracking-widest uppercase">
          Loading…
        </p>
      </div>
    </div>
  );
}
