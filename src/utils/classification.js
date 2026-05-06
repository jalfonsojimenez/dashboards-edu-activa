export function classifyScore(score) {
  if (score <= 50) return "basico";
  if (score <= 75) return "intermedio";
  return "avanzado";
}

export function countByLevel(scores = []) {
  return scores.reduce(
    (acc, score) => {
      const level = classifyScore(score);
      acc[level] += 1;
      return acc;
    },
    {
      basico: 0,
      intermedio: 0,
      avanzado: 0,
    }
  );
}
