export default function Loading() {
  return (
    <main className="loading-page" aria-busy="true" aria-label="Loading services">
      <div className="page-container">
        <div className="skeleton skeleton-line short" />
        <div className="skeleton skeleton-title" />
        <div className="skeleton skeleton-line" />
        <div className="skeleton-grid">
          {Array.from({ length: 6 }).map((_, index) => (
            <div className="skeleton skeleton-card" key={index} />
          ))}
        </div>
      </div>
    </main>
  );
}
