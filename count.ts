function countOccurrences<T extends string | number>(arr: T[]): Record<T, number> {
  const counts = {} as Record<T, number>;

  for (let item of arr) {
    counts[item] = (counts[item] || 0) + 1;
  }

  return counts;
}

console.log("Element Occurrences:", countOccurrences(["apple", "banana", "apple", "orange", "banana"]));