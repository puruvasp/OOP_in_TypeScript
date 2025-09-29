interface Payable {
    getSalary(): number;
}

class Employee implements Payable {
    private salary: number;

    constructor(salary: number) {
        this.salary = salary;
    }

    getSalary(): number {
        return this.salary;
    }
}

const emp = new Employee(40000);
console.log("Salary:", emp.getSalary());
