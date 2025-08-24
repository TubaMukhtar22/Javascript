// _________________________________CLASS_________________________________________________
// use class keyword to make class
// It is a template for JavaScript objects.
// then use method constructor(here use parameters){code to be exeuted}
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  ishumble() {
    console.log("YEs a human should be humble ");
  }
}
// used when bulk of objects are needed using same properties and methods
// class has 2 properties name and age
// A JavaScript class is not an object.
// It is a template for JavaScript objects
// means:    when you have class you can create objects from it as many as you want
// like this use class to make objects
// const Object=new Classname(values)
const Person1 = new Person("Hamza", 24);
Person1.ishumble();
const Person2 = new Person("Tuba", 22);
// The constructor method is called automatically when a new object is created
// The constructor method is a special method but yes is a method:
// IS CONSTRUCTOR IS JUST LIKE SIMPLE METHODS AND CAN BE REPLACED WITH SOME OTHER ONE
// NO ,it is not just a simple one but a special
// Can call super() in inheritance
// In subclasses (class Student extends Person), the constructor lets you call super() to initialize the parent class.
// No other method can do this.
// It auto-runs when new is used, initializes properties, and is the only place to call super() in inheritance.

// It has to have the exact name "constructor"
// It is executed automatically when a new object is created
// It is used to initialize object properties
// If you do not define a constructor method, JavaScript will add an empty constructor method.

console.log(Person1);
console.log(Person2);

// ________________________CLASS METHODS
// same as in object
// create class with class keyword
class Car {
  // constructor to initialized obj properties
  constructor(name, year) {
    this.name = name;
    this.year = year;
  }
  //   create age method
  age() {
    const d = new Date();
    return d.getFullYear() - this.year;
  }
  //   method1() {}
  //   method2() {}
  //   method3()  {}
}
const myCar = new Car("ford", 2014);
console.log(myCar);
// way to access method
// obj.method()
console.log(myCar.age());

// ------------------------------------SENDING PARAMETERS TO CLASS METHODS

// create class with class keyword
class Cars {
  // constructor to initialized obj properties
  constructor(name, year) {
    this.name = name;
    this.year = year;
  }
  //   create age method
  aged(x) {
    return x - this.year;
  }
  //   method1() {}
  //   method2() {}
  //   method3()  {}
}
let dat = new Date();
let currentyear = dat.getFullYear();

const mCar = new Cars("ford", 2000);
console.log(mCar);
// way to access method
// obj.method()
console.log(mCar.aged(currentyear)); //x value is currentyear
