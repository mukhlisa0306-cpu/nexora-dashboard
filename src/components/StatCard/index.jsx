import "./style.css";

function StatCard({ title, value, change, icon, color }) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <p>{title}</p>

        <div className={`stat-icon ${color}`}>
          {icon}
        </div>
      </div>

      <h2>{value}</h2>

      <div className="stat-change">
        <span>↗ {change}</span>
        <p>vs last month</p>
      </div>
    </div>
  );
}

export default StatCard;