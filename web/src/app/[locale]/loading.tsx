export default function Loading() {
  return (
    <div className="container-page py-16" role="status" aria-live="polite">
      <div className="h-8 w-1/3 animate-pulse rounded-md bg-neutral-200" />
      <div className="mt-4 h-4 w-2/3 animate-pulse rounded-md bg-neutral-200" />
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-64 animate-pulse rounded-lg bg-neutral-100" />
        ))}
      </div>
      <span className="sr-only">Loading…</span>
    </div>
  );
}
