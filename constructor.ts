class Student {
  name: string;
  rollNo: number;
  course: string;

  constructor(name: string, rollNo: number, course: string) {
    this.name = name;
    this.rollNo = rollNo;
    this.course = course;
  }

  displayDetails(): void {
    console.log(`Student Details:`);
    console.log(`Name: ${this.name}`);
    console.log(`Roll Number: ${this.rollNo}`);
    console.log(`Course: ${this.course}`);
  }
}

const student1 = new Student("Rahul", 101, "Computer Science");
student1.displayDetails();