// Javascript math object is use to do the mathematical task
// math object is static as all properties and methods can be accessed without creting math object frst
// SYNTAX
//           Math.property;
// math properties
// Math.Pi
// Math.E
// Math.LOG10E
// Math.SQRT1_2
// Math.SQRT2
// Math.LN10
// Math.LN2
// Math.LOG2E
console.log(Math.PI);
//        Math Methods
//   Syntax      Math.method(value)
// Math.round(x)        Returns x rounded to its nearest integer
// Math.ceil(x)         Returns x rounded UP to its nearest integer
// Math.floor(x)        Returns x rounded DOWN to its nearest integer
// Math.trunc(x)        Return the integer part of value

//                           Math.round
//return nearest value
console.log(Math.round(4.5));

//                           Math.ceil
console.log(Math.ceil(4.5));

//                           Math.floor
console.log(Math.floor(4.5));

//                          Math.trunc
console.log(Math.trunc(4.5));
console.log(Math.trunc(8.9));
console.log(Math.trunc(1.2));

//                          Math.sign
// return 1 if positive +
// return -1 if positive -
// return 0 if 0
console.log(Math.sign(9));
console.log(Math.sign(0));
console.log(Math.sign(-2));

//                          Math.POW
// return Math.pow(x,y)
// return value of x to the power of y
console.log(Math.pow(2, 3));

//                           Math.sqrt
// return the square rooot of value
console.log(Math.sqrt(64));

//                           Math.abs
// return the absolute value of value
console.log(Math.abs(-9.8));

//        --------------------------MATH.RANDOM()

// math.random return a number between 0 and 1
console.log(Math.random());
// always a no lower than 1

// -----------JAVSCRIPT RANDOM INTEGER
// Math.random used with Math.floor can be used together to return a random integer
// A Random Integer in JS?
// nothing like a js integer
// it is number without decimal value

// get a random value/integer between 0 and 9
const v1 = Math.floor(Math.random() * 10);
//   Math.floor(Math.random() * 10) + 1;
// HOW IT WORKS?
// Math.random() get a random value like 0.332809318
// when i multiply it with 19 it gets
// 3.32809318
// and now Math.floor(3.32809318)
// make it 3 as it return nearest integer value
console.log(v1);

// get a random value between 0 to 11
const v2 = Math.floor(Math.random() * 11);
console.log(v2);

// to get value between 0 to 99
const v3 = Math.floor(Math.random() * 100);
console.log(v3);

// to get the value 0 to 101
const v4 = Math.floor(Math.random() * 101);
// or   Math.floor(Math.random() * 100) + 1;
console.log(v4);

// ---------------------PROPER RANDOM FUNCTION()
// now gonna create a proper random function that take min and max value and
// give a random no between them
// to start with the concept
// it uses
// function getrandomno(min, max) {
// return Math.floor(Math.random()*(max-min)) + min
// };
// lets start
// frst Math.random give a no between 0 and less that 1
// forexamlpl 0.68474 ok now
//   min=5, max=10
// max-min (10-5)=5 it is defining how wide the range is
// range is 5 numbers long
// now (Math.random()*(max-min)) give
// l 0.68474*5= 3.4237
//         Math.floor give 3
// as this no is not a random no between 5 and 10
// so

// CONCEPT OF USING +min
// to add up the range to start from min atleat not froom zero so
// 3+5 =8
// this come in the range we want
function getrandomno(min, max) {
  // this include min but not max
  // to include max also we use (max - min + 1)
  return Math.floor(Math.random() * (max - min)) + min;
}
