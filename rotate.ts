function rotateArray<T>(arr: T[], positions: number): T[] {
  const k = positions % arr.length;
  const rotated = arr.slice(-k).concat(arr.slice(0, -k));
  return rotated;
}

console.log("Rotated Array:", rotateArray([1, 2, 3, 4, 5], 2));