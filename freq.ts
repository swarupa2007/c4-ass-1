function countCharFrequency(str: string): Record<string, number> {
  const freqMap: Record<string, number> = {};

  for (let char of str) {
    freqMap[char] = (freqMap[char] || 0) + 1;
  }

  return freqMap;
}

console.log("Character Frequencies:", countCharFrequency("hello world"));