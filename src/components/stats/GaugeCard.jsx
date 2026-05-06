import Card from "../ui/Card";

function GaugeCard({ value = 40 }) {
  const safeValue = Math.max(0, Math.min(100, value));
  const angle = -90 + (safeValue / 100) * 180;

  return (
    <Card title="Desempeño" className="gauge-card">
      <div className="gauge-card-body">
        <div className="gauge-wrap-real">
          <svg
            className="gauge-svg"
            viewBox="0 0 260 180"
            aria-label="Velocímetro de desempeño general"
          >
            {/* base */}
            <path
              d="M 40 150 A 90 90 0 0 1 220 150"
              stroke="#444"
              strokeWidth="18"
              fill="none"
              strokeLinecap="round"
            />

            {/* rojo */}
            <path
              d="M 40 150 A 90 90 0 0 1 85 72"
              stroke="#ef4444"
              strokeWidth="18"
              fill="none"
              strokeLinecap="round"
            />

            {/* amarillo */}
            <path
              d="M 85 72 A 90 90 0 0 1 175 72"
              stroke="#f59e0b"
              strokeWidth="18"
              fill="none"
              strokeLinecap="round"
            />

            {/* verde */}
            <path
              d="M 175 72 A 90 90 0 0 1 220 150"
              stroke="#22c55e"
              strokeWidth="18"
              fill="none"
              strokeLinecap="round"
            />

            {/* aguja */}
            <g transform={`rotate(${angle} 130 150)`}>
              <line
                x1="130"
                y1="150"
                x2="72"
                y2="150"
                stroke="white"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </g>

            {/* centro */}
            <circle cx="130" cy="150" r="7" fill="white" />

            {/* valor */}
            <text
              x="130"
              y="124"
              textAnchor="middle"
              fill="white"
              fontSize="20"
              fontWeight="700"
            >
              {safeValue}%
            </text>
          </svg>
        </div>

        <p className="gauge-caption">
          El desempeño general es de {safeValue}/100
        </p>
      </div>
    </Card>
  );
}

export default GaugeCard;
