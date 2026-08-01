function binaryToDecimal(binaryStr: string): number {
  let decimal = 0;
  let power = 0;

  for (let i = binaryStr.length - 1; i >= 0; i--) {
    if (binaryStr[i] === '1') {
      decimal += Math.pow(2, power);
    }
    power++;
  }

  return decimal;
}

console.log("Binary '1001' to Decimal:", binaryToDecimal("1001"));