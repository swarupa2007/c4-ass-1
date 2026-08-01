
function isPrime(num: number): boolean {
  if (num <= 1) return false;
  for (let i: number = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

const Value: number = 13;
console.log(`Is ${Value} a prime number?`, isPrime(Value));