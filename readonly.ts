class StudentWithReadonlyID {
  readonly studentID: number; // Cannot be changed after initialization
  name: string;

  constructor(studentID: number, name: string) {
    this.studentID = studentID;
    this.name = name;
  }

  display(): void {
    console.log(`ID: ${this.studentID}, Name: ${this.name}`);
  }
}

const s1 = new StudentWithReadonlyID(5001, "Aarav");
s1.display();

