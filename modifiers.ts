class Employee {
  public name: string;        // Accessible anywhere
  private salary: number;     // Accessible ONLY inside Employee class
  protected department: string; // Accessible in Employee and child classes

  constructor(name: string, salary: number, department: string) {
    this.name = name;
    this.salary = salary;
    this.department = department;
  }

  public getSalary(): number {
    return this.salary; // Allowed because this is inside the class
  }
}

// Child class inheriting from Employee
class Manager extends Employee {
  public showDepartment(): void {
    console.log(`Department: ${this.department}`); // Allowed (protected)
  }
}

const emp = new Employee("Priya", 60000, "Engineering");
console.log(`Employee Name: ${emp.name}`); 
console.log(`Employee Salary: $${emp.getSalary()}`); // Allowed via public method

