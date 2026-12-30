export function StatCard({ label, value, meta, icon: Icon, iconBg, iconColor }) {
  return (
    <div className="card stat-card">
      <div className="stat-card-top">
        <span className="stat-label">{label}</span>
        {Icon && (
          <div
            className="stat-icon"
            style={{ backgroundColor: iconBg, color: iconColor }}
          >
            <Icon size={17} />
          </div>
        )}
      </div>
      <div className="stat-value">{value}</div>
      {meta && <div className="stat-meta">{meta}</div>}
    </div>
  );
}
