import Card from "../ui/Card";

function ProfessorBarsCard({ items = [] }) {
  const max = Math.max(...items.map((item) => item.average), 1);

  return (
    <Card title="Promedio por profesor" className="bar-chart-card">
      <div className="bars-wrap">
        <div className="bars-chart">
          {items.map((item) => {
            const height = `${Math.max((item.average / max) * 260, 40)}px`;

            return (
              <div className="bar-item" key={item.professorId}>
                <div className="bar" style={{ height }} />
              </div>
            );
          })}
        </div>

        <div className="courses-scroll">
          {items.map((item) => (
            <div className="course-chip" key={item.professorId}>
              {item.professorName}
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

export default ProfessorBarsCard;
