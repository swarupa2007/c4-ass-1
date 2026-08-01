function findMissingNumber(arr: number[], n: number): number {
  const expectedSum = (n * (n + 1)) / 2;
  const actualSum = arr.reduce((sum, current) => sum + current, 0);
  return expectedSum - actualSum;
}


console.log("Missing number:", findMissingNumber([1, 2, 4, 5], 5));