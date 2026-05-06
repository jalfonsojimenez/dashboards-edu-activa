function StatNumber({ value, label }) {
  return (
    <div className="stat-number">
      <div className="stat-number-value">{value}</div>
      <div className="stat-number-label">{label}</div>
    </div>
  );
}

export default StatNumber;
