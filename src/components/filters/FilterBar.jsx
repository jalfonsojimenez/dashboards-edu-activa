import Card from "../ui/Card";
import FilterTabs from "./FilterTabs";
import FilterTags from "./FilterTags";

function FilterBar({
  mode = "teacher",
  resourceType,
  setResourceType,
  professors,
  selectedProfessors,
  toggleProfessor,
  topics,
  selectedTopics,
  toggleTopic,
  courses,
  selectedCourses,
  toggleCourse,
}) {
  return (
    <Card className="filter-card">
      <div className="filter-bar">
        <div>
          <p className="filter-label">Tipo de recurso</p>
          <FilterTabs value={resourceType} onChange={setResourceType} />
        </div>

        {mode === "institution" ? (
          <div>
            <p className="filter-label">Profesores</p>
            <FilterTags
              items={professors}
              selectedItems={selectedProfessors}
              onToggle={toggleProfessor}
            />
          </div>
        ) : null}

        <div>
          <p className="filter-label">Temas</p>
          <FilterTags
            items={topics}
            selectedItems={selectedTopics}
            onToggle={toggleTopic}
          />
        </div>

        <div>
          <p className="filter-label">Cursos</p>
          <FilterTags
            items={courses}
            selectedItems={selectedCourses}
            onToggle={toggleCourse}
          />
        </div>
      </div>
    </Card>
  );
}

export default FilterBar;
