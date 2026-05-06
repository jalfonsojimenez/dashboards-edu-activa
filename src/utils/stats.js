export function flattenScores(items = []) {
  return items.flatMap((item) => item.scores || []);
}

export function getAverage(numbers = []) {
  if (!numbers.length) return 0;
  const sum = numbers.reduce((acc, n) => acc + n, 0);
  return sum / numbers.length;
}

export function getMode(numbers = []) {
  if (!numbers.length) return 0;

  const counts = new Map();
  let maxCount = 0;
  let mode = numbers[0];

  for (const num of numbers) {
    const current = (counts.get(num) || 0) + 1;
    counts.set(num, current);

    if (current > maxCount) {
      maxCount = current;
      mode = num;
    }
  }

  return mode;
}

export function getStandardDeviation(numbers = []) {
  if (!numbers.length) return 0;

  const avg = getAverage(numbers);
  const variance =
    numbers.reduce((acc, num) => acc + (num - avg) ** 2, 0) / numbers.length;

  return Math.sqrt(variance);
}

export function roundStat(value, decimals = 1) {
  return Number(value.toFixed(decimals));
}
