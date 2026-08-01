function findGCD(a: number, b: number): number {
  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

function findLCM(a: number, b: number): number {
  return (a * b) / findGCD(a, b);
}

const n1: number = 12, n2: number = 18;
console.log(`GCD of ${n1} and ${n2}:`, findGCD(n1, n2));
console.log(`LCM of ${n1} and ${n2}:`, findLCM(n1, n2));