// One labelled bar. `open` flips true when the drawer opens so the bar animates in.
export default function NutrientBar({ label, value, unit, max, open }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div className="nutrient">
      <div className="d-flex justify-content-between">
        <span>{label}</span>
        <strong>{value} {unit}</strong>
      </div>
      <div className="progress" role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin="0" aria-valuemax={max}>
        <div className="progress-bar" style={{ width: open ? `${pct}%` : "0%" }} />
      </div>
    </div>
  );
}
