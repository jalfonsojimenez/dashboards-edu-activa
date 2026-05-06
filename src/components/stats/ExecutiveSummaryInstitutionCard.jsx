import { useMemo } from "react";
import Card from "../ui/Card";
import mockExecutiveSummaryInstitutionData from "../../data/mockExecutiveSummaryInstitutionData";
import { useExecutiveSummaryInstitutionFilters } from "../../hooks/useExecutiveSummaryInstitutionFilters";

function ExecutiveSummaryInstitutionCard() {
  const {
    selectedProfessorId,
    selectedCourseId,
    selectedCaseId,
    selectedTags,
    professorOptions,
    courseOptions,
    caseOptions,
    availableTags,
    visibleSections,
    filteredReports,
    setSelectedProfessorId,
    setSelectedCourseId,
    setSelectedCaseId,
    toggleTag,
    clearTags,
  } = useExecutiveSummaryInstitutionFilters(mockExecutiveSummaryInstitutionData);

  const downloadPayload = useMemo(() => {
    const header = filteredReports
      .map(
        (report) =>
          `Profesor: ${report.professorName}\nCurso: ${report.courseName}\nCaso: ${report.caseName}\n`
      )
      .join("\n--------------------\n\n");

    const sectionsText = visibleSections
      .map(
        (section) =>
          `${section.title}\nProfesor: ${section.professorName}\nCurso: ${section.courseName}\nCaso: ${section.caseName}\n\n${section.content}`
      )
      .join("\n\n==============================\n\n");

    return `${header}\n\n${sectionsText}`.trim();
  }, [filteredReports, visibleSections]);

  function handleDownload() {
    const fallbackText =
      downloadPayload ||
      "Simulación de descarga del resumen institucional. No hay secciones seleccionadas.";

    const blob = new Blob([fallbackText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "resumen-institucional-simulado.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  return (
    <Card title="Resumen ejecutivo institucional" className="executive-summary-card">
      <div className="executive-summary-toolbar">
        <div className="summary-selects">
          <div className="summary-select-group">
            <label className="summary-label">Profesor</label>
            <select
              className="summary-select"
              value={selectedProfessorId}
              onChange={(e) => setSelectedProfessorId(e.target.value)}
            >
              <option value="todos">Todos</option>
              {professorOptions.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          <div className="summary-select-group">
            <label className="summary-label">Curso</label>
            <select
              className="summary-select"
              value={selectedCourseId}
              onChange={(e) => setSelectedCourseId(e.target.value)}
            >
              <option value="todos">Todos</option>
              {courseOptions.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          <div className="summary-select-group">
            <label className="summary-label">Caso</label>
            <select
              className="summary-select"
              value={selectedCaseId}
              onChange={(e) => setSelectedCaseId(e.target.value)}
            >
              <option value="todos">Todos</option>
              {caseOptions.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="summary-toolbar-actions">
          <button type="button" className="summary-clear-btn" onClick={clearTags}>
            Limpiar etiquetas
          </button>
          <button type="button" className="summary-download-btn" onClick={handleDownload}>
            Descargar resumen
          </button>
        </div>
      </div>

      <div className="summary-tags-block">
        <p className="summary-tags-title">Selecciona las secciones que quieres mostrar</p>

        <div className="summary-tags">
          {availableTags.map((tag) => (
            <button
              key={tag.key}
              type="button"
              className={selectedTags.includes(tag.key) ? "summary-tag active" : "summary-tag"}
              onClick={() => toggleTag(tag.key)}
            >
              {tag.title}
            </button>
          ))}
        </div>
      </div>

      <div className="summary-content">
        {!selectedTags.length ? (
          <div className="summary-empty">
            No hay secciones seleccionadas todavía. La institución puede armar el resumen a la carta filtrando también por profesor.
          </div>
        ) : (
          visibleSections.map((section, index) => (
            <article className="summary-section" key={`${section.reportId}-${section.key}-${index}`}>
              <div className="summary-section-meta">
                <span>{section.professorName}</span>
                <span>{section.courseName}</span>
                <span>{section.caseName}</span>
              </div>

              <h3 className="summary-section-title">{section.title}</h3>
              <p className="summary-section-text">{section.content}</p>
            </article>
          ))
        )}
      </div>
    </Card>
  );
}

export default ExecutiveSummaryInstitutionCard;
