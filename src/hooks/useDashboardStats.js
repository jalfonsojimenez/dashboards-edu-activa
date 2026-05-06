import { useMemo } from "react";
import { countByLevel } from "../utils/classification";
import {
  flattenScores,
  getAverage,
  getMode,
  getStandardDeviation,
  roundStat,
} from "../utils/stats";
import {
  getCourseAverages,
  getProfessorAverages,
  getTopResources,
} from "../utils/selectors";

export function useDashboardStats(data = []) {
  return useMemo(() => {
    const allScores = flattenScores(data);
    const levels = countByLevel(allScores);
    const courseAverages = getCourseAverages(data);
    const professorAverages = getProfessorAverages(data);
    const topResources = getTopResources(data, 5);

    return {
      totalResources: data.length,
      totalScores: allScores.length,
      average: roundStat(getAverage(allScores), 1),
      mode: roundStat(getMode(allScores), 1),
      stdDev: roundStat(getStandardDeviation(allScores), 1),
      levels,
      courseAverages,
      professorAverages,
      topResources,
    };
  }, [data]);
}
