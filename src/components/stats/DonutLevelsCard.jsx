import Card from "../ui/Card";

function DonutLevelsCard({ levels }) {
  const total = levels.basico + levels.intermedio + levels.avanzado || 1;

  const basic = (levels.basico / total) * 100;
  const intermediate = (levels.intermedio / total) * 100;
  const advanced = (levels.avanzado / total) * 100;

  return (
    <Card title="Nivel de desempeño">
      <div className="donut-layout">
        <div className="donut-mock">
          <div className="donut-center">
            <strong>100%</strong>
            <span>alumnos</span>
          </div>
        </div>

        <div className="donut-legend">
          <div className="legend-row">
            <span className="legend-dot basic" />
            <span>Básico</span>
            <strong>{basic.toFixed(0)}%</strong>
          </div>
          <div className="legend-row">
            <span className="legend-dot intermediate" />
            <span>Intermedio</span>
            <strong>{intermediate.toFixed(0)}%</strong>
          </div>
          <div className="legend-row">
            <span className="legend-dot advanced" />
            <span>Avanzado</span>
            <strong>{advanced.toFixed(0)}%</strong>
          </div>
        </div>
      </div>
    </Card>
  );
}

export default DonutLevelsCard;
