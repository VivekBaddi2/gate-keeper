export default function KpiCard({ label, value, note, icon: Icon, tone }) {
  return (
    <article className="kpi-card">
      <div className="kpi-card-top">
        <p>{label}</p>
        <span className={`kpi-icon kpi-icon-${tone}`}>
          <Icon aria-hidden="true" />
        </span>
      </div>
      <p className="kpi-value">{value}</p>
      <div className="kpi-note">
        <span className={`kpi-note-dot kpi-note-dot-${tone}`} aria-hidden="true" />
        <span>{note}</span>
      </div>
    </article>
  );
}