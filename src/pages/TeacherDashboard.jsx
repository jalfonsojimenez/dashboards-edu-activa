import DashboardLayout from "../components/layout/DashboardLayout";
import FilterBar from "../components/filters/FilterBar";
import GaugeCard from "../components/stats/GaugeCard";
import BarChartCard from "../components/stats/BarChartCard";
import TripleMetricCard from "../components/stats/TripleMetricCard";
import DonutLevelsCard from "../components/stats/DonutLevelsCard";
import TopResourcesCard from "../components/stats/TopResourcesCard";
import ExecutiveSummaryCard from "../components/stats/ExecutiveSummaryCard";
import Card from "../components/ui/Card";

import mockDashboardData from "../data/mockDashboardData";
import { useDashboardFilters } from "../hooks/useDashboardFilters";
import { useDashboardStats } from "../hooks/useDashboardStats";

function TeacherDashboard() {
  const teacherOnlyData = mockDashboardData.filter(
    (item) => item.professorId === "jorge-gonzalez"
  );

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
  } = useDashboardFilters(teacherOnlyData);

  const stats = useDashboardStats(filteredData);

  return (
    <DashboardLayout role="teacher">
      <section className="dashboard-page">
        <h1 className="page-title">Dashboard profesor</h1>

        <FilterBar
          mode="teacher"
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
          <ExecutiveSummaryCard />
        </div>
      </section>
    </DashboardLayout>
  );
}

export default TeacherDashboard;
