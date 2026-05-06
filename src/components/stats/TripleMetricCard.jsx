import Card from "../ui/Card";
import StatNumber from "./StatNumber";

function TripleMetricCard({ average, mode, stdDev }) {
  return (
    <Card>
      <div className="triple-metric">
        <StatNumber value={average} label="Media" />
        <StatNumber value={mode} label="Moda" />
        <StatNumber value={stdDev} label="Desviación estándar" />
      </div>
    </Card>
  );
}

export default TripleMetricCard;
