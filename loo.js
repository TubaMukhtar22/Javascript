// LOOPS IN JS
// for loop = loop through block of code a no of times
// for of=    loop through values of iterable object
// for in =   loop through properties of object
// while loop = loop through block of code when a specified condition is true

// ---------------------------FOR LOOP
// execute block of code ,several no of times
// handy if code is to be executed for a no of times
// for different value

const car = ["volvo", "mercedes", "hundai", "bulan"];
let text = " ";
for (let i = 0; i < car.length; i++) {
  // good practice is to do to run fast
  // L=car.length
  //  i<=L EXCEPT DOING i <= car.lenght;
  console.log(car[i]);
}

// -----------------------CREATION

// LOOP is created with optional three expressions
// for ( expressions1 ;  expressions 2;  expressions3){
// }
// expression 1 == execute 1 time before code execution of code block {i=0}
//  expression 2== define condition for executing block of code {i<=L}
//  expression 3== increment or decrement , execute after each iteration of code block {i++}

// can omit expression 1 if

// if variable is declared and initialized before loop
// let i = 2;
// let len = cars.length;
// let text = "";
// for (; i < len; i++) {
//   text += cars[i] + "<br>";
// }

//             can initiate many values separated by comma
// for (i = 0, len = cars.length, text = ""; i < len; i++) {
//   text += cars[i] + "<br>";
// }

//  expression 3 can be omitted if value is incremented or decremneted inside loop
//
// let i = 0;
// let len = cars.length;
// let text = "";
// for (; i < len; ) {
//   text += cars[i] + "<br>";
//   i++;
// }

// In the first example, using var, the variable declared in the loop redeclares the variable outside the loop.

// var i = 5;
//for (var i = 0; i < 10; i++) {
// some code
// }
// Here i is 10

// In the second example, using let, the variable declared in the loop does not redeclare the variable outside the loop.

// let i = 5;
// / for (let i = 0; i < 10; i++) {
//   // some code
// }
// Here i is 5

// When let is used to declare the i variable in a loop, the i variable will only be visible within the loop

// --------------------------------------------FOR IN LOOP
// loop through the properties of object like frstName, lastName

// syntax
// Syntax
// for (key in object) {
//   // code block to be executed
// }

const Person = {
  frstName: "hmza",
  lastName: "Mukhtar",
  age: 23,
};
for (let x in Person) {
  //   console.log(x);
  //   just give the keys
  console.log(x, ":", Person[x]);
  //   for values
}

// The for in loop iterates over a person object
// Each iteration returns a key (x)
// The key is used to access the value of the key
// The value of the key is person[x]

// IMP NOTES:
//  dont use it for array
// for array we use array.foreach()

// ---------------------------------------FOR OF LOOP
// loop through values of iterable objectSyntax
// for (variable of iterable) {
//   // code block to be executed
// }
// variable - For every iteration the value of the next property is assigned to the variable.
// Variable can be declared with const, let, or var.
// An object that has iterable properties.

const arr1 = ["tuba", "hmza", "mhm", "hmad"];
for (let x of arr1) {
  console.log(x);
  //   directly give the values
}

//    ---------------------------------      over string
let language = "JavaScript";

for (let v of language) {
  console.log(v);
}
// do not work with object , as they are not directly iterable

// const Person1 = {
//   frstName: "hmad",
//   lastName: "Mukhtar",
//   age: 18,
// };
// for (let x of Person) {
//   //   console.log(x);
//   //   just give the keys
//   console.log(x);
//   //   for values
// }

// -------------------------------------WHILE LOOP
// FRST check the conditon then execute the block of code
// until condition is satisfied

// The while loop loops through a block of code as long as a specified condition is true.

// Syntax
// while (condition) {
//   // code block to be executed
// }
let r = 1;
while (r < 10) {
  console.log(r);
  r++;
}

// ----------------------------------------DO WHILE loop
// this loop execute the code atleast 1 time before checking
// condititon for further execution
let r1 = 10;
do {
  console.log(r1);
  r1++;
} while (r1 < 10);
