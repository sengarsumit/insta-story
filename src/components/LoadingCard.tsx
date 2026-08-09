export function LoadingCard() {
  return (
    <section className="loading-card" aria-live="polite" aria-busy="true">
      <div className="section-heading">
        <h2>Loading stories</h2>
        <span>Please wait</span>
      </div>

      <div className="loading-rail" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, index) => (
          <div className="loading-avatar" key={index} />
        ))}
      </div>

      <div className="loading-panel" aria-hidden="true" />
    </section>
  );
}
