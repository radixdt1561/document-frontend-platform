export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 space-y-3">
      <div className="h-6 w-32 animate-pulse rounded bg-gray-200" />
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="h-12 animate-pulse rounded-lg bg-gray-200" />
      ))}
    </div>
  );
}
