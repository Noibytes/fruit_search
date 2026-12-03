export function Loading() {
  return (
    <div className="status" role="status">
      <div className="spinner-border" aria-hidden="true" />
      <p>Picking fruit from the API…</p>
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="status" role="alert">
      <p className="status-title">Could not load fruits</p>
      <p>{message}</p>
      <button type="button" className="btn surprise-btn" onClick={onRetry}>Try again</button>
    </div>
  );
}

export function Empty({ query, onClear }) {
  return (
    <div className="status">
      <p className="status-title">No fruit matches “{query}”</p>
      <p>Check the spelling, or search by family such as “citrus” or “berry”.</p>
      <button type="button" className="btn surprise-btn" onClick={onClear}>Clear filters</button>
    </div>
  );
}
