import { getAverage } from "./stats";

export function getUniqueCourses(data = []) {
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
}

export function getUniqueProfessors(data = []) {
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
}

export function getUniqueTopics(data = []) {
  const map = new Map();

  data.forEach((item) => {
    if (!map.has(item.topicId)) {
      map.set(item.topicId, {
        id: item.topicId,
        name: item.topicName,
      });
    }
  });

  return Array.from(map.values());
}

export function getCourseAverages(data = []) {
  const grouped = new Map();

  data.forEach((item) => {
    if (!grouped.has(item.courseId)) {
      grouped.set(item.courseId, {
        courseId: item.courseId,
        courseName: item.courseName,
        scores: [],
      });
    }

    grouped.get(item.courseId).scores.push(...item.scores);
  });

  return Array.from(grouped.values())
    .map((course) => ({
      courseId: course.courseId,
      courseName: course.courseName,
      average: getAverage(course.scores),
    }))
    .sort((a, b) => b.average - a.average);
}

export function getTopResources(data = [], limit = 5) {
  return [...data]
    .map((item) => ({
      id: item.id,
      name: item.resourceName,
      courseName: item.courseName,
      professorName: item.professorName,
      average: getAverage(item.scores),
    }))
    .sort((a, b) => b.average - a.average)
    .slice(0, limit);
}

export function getProfessorAverages(data = []) {
  const grouped = new Map();

  data.forEach((item) => {
    if (!grouped.has(item.professorId)) {
      grouped.set(item.professorId, {
        professorId: item.professorId,
        professorName: item.professorName,
        scores: [],
      });
    }

    grouped.get(item.professorId).scores.push(...item.scores);
  });

  return Array.from(grouped.values())
    .map((professor) => ({
      professorId: professor.professorId,
      professorName: professor.professorName,
      average: getAverage(professor.scores),
    }))
    .sort((a, b) => b.average - a.average);
}
