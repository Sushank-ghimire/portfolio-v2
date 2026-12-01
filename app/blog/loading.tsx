export default function BlogLoading() {
  return (
    <main
      id="main-content"
      className="blog-container min-h-screen pb-24 pt-14"
      aria-busy="true"
      aria-live="polite"
    >
      <span className="sr-only">Loading articles…</span>

      <div
        className="animate-pulse motion-reduce:animate-none"
        aria-hidden="true"
      >
        {/* Header */}
        <div className="mb-5 h-12 w-40 rounded-md bg-blog-tag" />
        <div className="mb-14 h-5 max-w-lg rounded bg-blog-tag" />

        {/* Section bar */}
        <div className="mb-2 flex items-center justify-between border-b border-blog-divider pb-4">
          <div className="h-5 w-32 rounded bg-blog-tag" />
          <div className="h-3 w-20 rounded bg-blog-tag" />
        </div>

        {/* Cards */}
        <div className="divide-y divide-blog-divider">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="py-7">
              <div className="mb-4 h-3 w-48 rounded bg-blog-tag" />
              <div className="mb-4 h-7 max-w-md rounded bg-blog-tag" />
              <div className="mb-2 h-4 max-w-2xl rounded bg-blog-tag" />
              <div className="mb-5 h-4 max-w-xl rounded bg-blog-tag" />
              <div className="flex gap-2">
                <div className="h-6 w-16 rounded-md bg-blog-tag" />
                <div className="h-6 w-20 rounded-md bg-blog-tag" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
