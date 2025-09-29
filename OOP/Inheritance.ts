class Animal {
    constructor(public name: string) {}

    makeSound(): string {
        return "Some generic sound";
    }
}

class Dog extends Animal {
    makeSound(): string {
        return "Woof Woof ";
    }
}

const dog = new Dog("Buddy");
console.log(dog.name);
console.log(dog.makeSound());
