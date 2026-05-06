import Card from "../ui/Card";

function TopResourcesCard({ items = [] }) {
  return (
    <Card title="Recursos con mayor puntaje">
      <div className="top-list">
        {items.map((item) => (
          <div className="top-item" key={item.id}>
            <div>
              <div className="top-item-name">{item.name}</div>
              <div className="top-item-course">{item.courseName}</div>
              <div className="top-item-course">{item.professorName}</div>
            </div>
            <div className="top-item-score">{item.average.toFixed(1)}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}

export default TopResourcesCard;
