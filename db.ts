function decimalToBinary(num: number): string {
  if (num === 0) return "0";
  let binary = "";
  let temp = num;

  while (temp > 0) {
    binary = (temp % 2) + binary;
    temp = Math.floor(temp / 2);
  }

  return binary;
}

console.log("Decimal 13 to Binary:", decimalToBinary(13));