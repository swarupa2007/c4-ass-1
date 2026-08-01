class CollegeInfo {
  static collegeName: string = "Global Institute of Technology";

  static getCollegeDetails(): void {
    console.log(`Welcome to ${CollegeInfo.collegeName}`);
  }
}

// Accessing static members directly through the class name without creating an instance ('new')
console.log("College Name:", CollegeInfo.collegeName);
CollegeInfo.getCollegeDetails();