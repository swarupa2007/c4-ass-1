function mergeArrays<T>(arr1: T[], arr2: T[]): T[] {
  return [...arr1, ...arr2];
}

const numbers1: number[] = [1, 2, 3];
const numbers2: number[] = [4, 5, 6];

console.log("Merged Array:", mergeArrays(numbers1, numbers2));