import DashboardLayout from "../components/layout/DashboardLayout";
import FilterBar from "../components/filters/FilterBar";
import GaugeCard from "../components/stats/GaugeCard";
import BarChartCard from "../components/stats/BarChartCard";
import ProfessorBarsCard from "../components/stats/ProfessorBarsCard";
import TripleMetricCard from "../components/stats/TripleMetricCard";
import DonutLevelsCard from "../components/stats/DonutLevelsCard";
import TopResourcesCard from "../components/stats/TopResourcesCard";
import ExecutiveSummaryInstitutionCard from "../components/stats/ExecutiveSummaryInstitutionCard";
import Card from "../components/ui/Card";

import { useDashboardFilters } from "../hooks/useDashboardFilters";
import { useDashboardStats } from "../hooks/useDashboardStats";
import { useDashboardData } from "../hooks/useDashboardData";

function InstitutionDashboard() {
  const {
    data: dashboardData,
    loading,
    error,
  } = useDashboardData("/api/dashboard/institution");

  const {
    resourceType,
    setResourceType,
    selectedProfessors,
    toggleProfessor,
    selectedTopics,
    toggleTopic,
    selectedCourses,
    toggleCourse,
    professors,
    topics,
    courses,
    filteredData,
  } = useDashboardFilters(dashboardData);

  const stats = useDashboardStats(filteredData);

  if (loading) {
    return (
      <DashboardLayout role="institution">
        <section className="dashboard-page">
          <h1 className="page-title">Dashboard institucional</h1>
          <p>Cargando dashboard...</p>
        </section>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout role="institution">
        <section className="dashboard-page">
          <h1 className="page-title">Dashboard institucional</h1>
          <p>Error cargando datos: {error}</p>
        </section>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="institution">
      <section className="dashboard-page">
        <h1 className="page-title">Dashboard institucional</h1>

        <FilterBar
          mode="institution"
          resourceType={resourceType}
          setResourceType={setResourceType}
          professors={professors}
          selectedProfessors={selectedProfessors}
          toggleProfessor={toggleProfessor}
          topics={topics}
          selectedTopics={selectedTopics}
          toggleTopic={toggleTopic}
          courses={courses}
          selectedCourses={selectedCourses}
          toggleCourse={toggleCourse}
        />

        <div className="dashboard-grid">
          <GaugeCard value={stats.average} />
          <BarChartCard items={stats.courseAverages} />

          <TripleMetricCard
            average={stats.average}
            mode={stats.mode}
            stdDev={stats.stdDev}
          />

          <DonutLevelsCard levels={stats.levels} />
          <ProfessorBarsCard items={stats.professorAverages} />
          <TopResourcesCard items={stats.topResources} />

          <Card title="Cantidad de resultados">
            <div className="levels-summary">
              <div className="level-box">
                <span>Básico</span>
                <strong>{stats.levels.basico}</strong>
              </div>
              <div className="level-box">
                <span>Intermedio</span>
                <strong>{stats.levels.intermedio}</strong>
              </div>
              <div className="level-box">
                <span>Avanzado</span>
                <strong>{stats.levels.avanzado}</strong>
              </div>
            </div>
          </Card>
        </div>

        <div className="full-width-section">
          <ExecutiveSummaryInstitutionCard />
        </div>
      </section>
    </DashboardLayout>
  );
}

export default InstitutionDashboard;
