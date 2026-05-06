import { useMemo, useState } from "react";

export function useExecutiveSummaryFilters(data = []) {
  const [selectedCourseId, setSelectedCourseId] = useState("todos");
  const [selectedCaseId, setSelectedCaseId] = useState("todos");
  const [selectedTags, setSelectedTags] = useState([]);

  const courseOptions = useMemo(() => {
    const map = new Map();

    data.forEach((item) => {
      if (!map.has(item.courseId)) {
        map.set(item.courseId, {
          id: item.courseId,
          name: item.courseName,
        });
      }
    });

    return Array.from(map.values());
  }, [data]);

  const caseOptions = useMemo(() => {
    const filteredByCourse =
      selectedCourseId === "todos"
        ? data
        : data.filter((item) => item.courseId === selectedCourseId);

    const map = new Map();

    filteredByCourse.forEach((item) => {
      if (!map.has(item.caseId)) {
        map.set(item.caseId, {
          id: item.caseId,
          name: item.caseName,
        });
      }
    });

    return Array.from(map.values());
  }, [data, selectedCourseId]);

  const filteredReports = useMemo(() => {
    return data.filter((item) => {
      const matchesCourse =
        selectedCourseId === "todos" || item.courseId === selectedCourseId;

      const matchesCase =
        selectedCaseId === "todos" || item.caseId === selectedCaseId;

      return matchesCourse && matchesCase;
    });
  }, [data, selectedCourseId, selectedCaseId]);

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
            courseName: report.courseName,
            caseName: report.caseName,
            professor: report.professor,
            institution: report.institution,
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

  function handleCourseChange(courseId) {
    setSelectedCourseId(courseId);
    setSelectedCaseId("todos");
    setSelectedTags([]);
  }

  function handleCaseChange(caseId) {
    setSelectedCaseId(caseId);
    setSelectedTags([]);
  }

  return {
    selectedCourseId,
    selectedCaseId,
    selectedTags,
    courseOptions,
    caseOptions,
    availableTags,
    visibleSections,
    filteredReports,
    setSelectedCourseId: handleCourseChange,
    setSelectedCaseId: handleCaseChange,
    toggleTag,
    clearTags,
  };
}
