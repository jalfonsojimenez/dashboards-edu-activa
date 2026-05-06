import { useMemo, useState } from "react";
import {
  getUniqueCourses,
  getUniqueProfessors,
  getUniqueTopics,
} from "../utils/selectors";

export function useDashboardFilters(data = []) {
  const [resourceType, setResourceType] = useState("todas");
  const [selectedProfessors, setSelectedProfessors] = useState(["todas"]);
  const [selectedTopics, setSelectedTopics] = useState(["todas"]);
  const [selectedCourses, setSelectedCourses] = useState(["todas"]);

  const courses = useMemo(() => getUniqueCourses(data), [data]);
  const professors = useMemo(() => getUniqueProfessors(data), [data]);
  const topics = useMemo(() => getUniqueTopics(data), [data]);

  function toggleGeneric(id, current, setter) {
    if (id === "todas") {
      setter(["todas"]);
      return;
    }

    setter((prev) => {
      const withoutAll = prev.filter((item) => item !== "todas");
      const exists = withoutAll.includes(id);

      const next = exists
        ? withoutAll.filter((item) => item !== id)
        : [...withoutAll, id];

      return next.length ? next : ["todas"];
    });
  }

  function toggleProfessor(professorId) {
    toggleGeneric(professorId, selectedProfessors, setSelectedProfessors);
  }

  function toggleTopic(topicId) {
    toggleGeneric(topicId, selectedTopics, setSelectedTopics);
  }

  function toggleCourse(courseId) {
    toggleGeneric(courseId, selectedCourses, setSelectedCourses);
  }

  const filteredData = useMemo(() => {
    return data.filter((item) => {
      const matchesType =
        resourceType === "todas" ? true : item.resourceType === resourceType;

      const matchesProfessor =
        selectedProfessors.includes("todas")
          ? true
          : selectedProfessors.includes(item.professorId);

      const matchesTopic =
        selectedTopics.includes("todas")
          ? true
          : selectedTopics.includes(item.topicId);

      const matchesCourse =
        selectedCourses.includes("todas")
          ? true
          : selectedCourses.includes(item.courseId);

      return matchesType && matchesProfessor && matchesTopic && matchesCourse;
    });
  }, [data, resourceType, selectedProfessors, selectedTopics, selectedCourses]);

  return {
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
  };
}
