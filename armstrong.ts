function isArmstrong(num: number): boolean {
  const strNum = num.toString();
  const power = strNum.length;
  let sum = 0;

  for (let char of strNum) {
    sum += Math.pow(parseInt(char), power);
  }

  return sum === num;
}

console.log("Is 777 Armstrong?", isArmstrong(777));