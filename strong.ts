function factorial(n: number): number {
  let fact = 1;
  for (let i = 1; i <= n; i++) fact *= i;
  return fact;
}

function isStrong(num: number): boolean {
  let sum = 0;
  let temp = num;

  while (temp > 0) {
    let digit = temp % 10;
    sum += factorial(digit);
    temp = Math.floor(temp / 10);
  }

  return sum === num;
}

console.log("Is 145 Strong?", isStrong(145));