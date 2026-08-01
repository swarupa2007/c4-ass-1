function sumOfDigits(num: number): number {
  let sum = 0;
  let temp = Math.abs(num);

  while (temp > 0) {
    sum += temp % 10;
    temp = Math.floor(temp / 10);
  }

  return sum;
}

console.log("Sum of digits of 4321:", sumOfDigits(4321));