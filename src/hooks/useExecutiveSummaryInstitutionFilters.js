import { useMemo, useState } from "react";

export function useExecutiveSummaryInstitutionFilters(data = []) {
  const [selectedProfessorId, setSelectedProfessorId] = useState("todos");
  const [selectedCourseId, setSelectedCourseId] = useState("todos");
  const [selectedCaseId, setSelectedCaseId] = useState("todos");
  const [selectedTags, setSelectedTags] = useState([]);

  const professorOptions = useMemo(() => {
    const map = new Map();
    data.forEach((item) => {
      if (!map.has(item.professorId)) {
        map.set(item.professorId, {
          id: item.professorId,
          name: item.professorName,
        });
      }
    });
    return Array.from(map.values());
  }, [data]);

  const courseOptions = useMemo(() => {
    const filtered =
      selectedProfessorId === "todos"
        ? data
        : data.filter((item) => item.professorId === selectedProfessorId);

    const map = new Map();
    filtered.forEach((item) => {
      if (!map.has(item.courseId)) {
        map.set(item.courseId, {
          id: item.courseId,
          name: item.courseName,
        });
      }
    });
    return Array.from(map.values());
  }, [data, selectedProfessorId]);

  const caseOptions = useMemo(() => {
    const filtered = data.filter((item) => {
      const matchesProfessor =
        selectedProfessorId === "todos" || item.professorId === selectedProfessorId;
      const matchesCourse =
        selectedCourseId === "todos" || item.courseId === selectedCourseId;
      return matchesProfessor && matchesCourse;
    });

    const map = new Map();
    filtered.forEach((item) => {
      if (!map.has(item.caseId)) {
        map.set(item.caseId, {
          id: item.caseId,
          name: item.caseName,
        });
      }
    });

    return Array.from(map.values());
  }, [data, selectedProfessorId, selectedCourseId]);

  const filteredReports = useMemo(() => {
    return data.filter((item) => {
      const matchesProfessor =
        selectedProfessorId === "todos" || item.professorId === selectedProfessorId;
      const matchesCourse =
        selectedCourseId === "todos" || item.courseId === selectedCourseId;
      const matchesCase =
        selectedCaseId === "todos" || item.caseId === selectedCaseId;

      return matchesProfessor && matchesCourse && matchesCase;
    });
  }, [data, selectedProfessorId, selectedCourseId, selectedCaseId]);

  const availableTags = useMemo(() => {
    const map = new Map();

    filteredReports.forEach((report) => {
      report.sections.forEach((section) => {
        if (!map.has(section.key)) {
          map.set(section.key, {
            key: section.key,
            title: section.title,
          });
        }
      });
    });

    return Array.from(map.values());
  }, [filteredReports]);

  const visibleSections = useMemo(() => {
    if (!selectedTags.length) return [];

    const merged = [];

    filteredReports.forEach((report) => {
      report.sections.forEach((section) => {
        if (selectedTags.includes(section.key)) {
          merged.push({
            ...section,
            reportId: report.id,
            professorName: report.professorName,
            courseName: report.courseName,
            caseName: report.caseName,
          });
        }
      });
    });

    return merged;
  }, [filteredReports, selectedTags]);

  function toggleTag(tagKey) {
    setSelectedTags((prev) =>
      prev.includes(tagKey)
        ? prev.filter((key) => key !== tagKey)
        : [...prev, tagKey]
    );
  }

  function clearTags() {
    setSelectedTags([]);
  }

  function handleProfessorChange(value) {
    setSelectedProfessorId(value);
    setSelectedCourseId("todos");
    setSelectedCaseId("todos");
    setSelectedTags([]);
  }

  function handleCourseChange(value) {
    setSelectedCourseId(value);
    setSelectedCaseId("todos");
    setSelectedTags([]);
  }

  function handleCaseChange(value) {
    setSelectedCaseId(value);
    setSelectedTags([]);
  }

  return {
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
    setSelectedProfessorId: handleProfessorChange,
    setSelectedCourseId: handleCourseChange,
    setSelectedCaseId: handleCaseChange,
    toggleTag,
    clearTags,
  };
}
