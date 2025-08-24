// ______________________________________NUMBERS IN JS__________________________________________________
// numbers in js
// -------------------------------BASIC METHODS (Global to JS)
// ----------------------------------------------------toString() methdod
// toString method is used to convert a number to string value
// can be a single value
console.log((9).toString());
// can be variables
let x = 67;
console.log(x.toString());
// can be expressions
console.log((12 + 100).toString());

// can also convert no to a different base
let y = 1933;
let n = y.toString(2);
// --------------------------------------------------toExponential() method
// return a string ,round off the numbers, convert to exponential notation
// parameter tell the numbers of characters behind the decimal point
let x1 = 6.7893;
console.log(x1.toExponential(2));
console.log(x1.toExponential(3));
console.log(x1.toExponential(4));

// ----------------------------------------------------tofixed ()
// this method return string ,with the numbers written with specified decimal length
let x2 = 9.656;
console.log(x2.toFixed(0));
console.log(x2.toFixed(2));
console.log(x2.toFixed(4));
console.log(x2.toFixed(6));
// toFixed(2) is perfect for working with money

// ----------------------------------------------------toPrecision()
// return a string with the numbers of specified length
let x3 = 9.656;
console.log(x3.toPrecision());
console.log(x3.toPrecision(2));
console.log(x3.toPrecision(4));
console.log(x3.toPrecision(6));

// CONVERTING VARIABLES TO NUMBERS(JS global methods)
// Number()   return number from argument
// ParseInt( )  parses its argument and return the whole number
// parseFloat()  parses its argument and return the floating number

//  ----------------------------------------------Number()
// number method is used to convert js variables to numbers
Number("3.14");
Number(true);
Number("  10 ");
Number("John"); //in this case NaN is returned
// used to convert Date()
Number(new Date("2000-10-09"));
// The Date() method returns the number of milliseconds since 1.1.1970

// ----------------------------------------------ParseInt()
// parses the argument and return a whole no
// spaces are allowed , only frst no will be returned
parseInt(" 10 ");
parseInt(" -10 20");
parseInt(" 10.33 ");
parseInt(" 10  6");
parseInt(" 10 years");
parseInt(" Years 10 "); //this will be NaN

// ----------------------------------------------ParseFloat()
// parses the arguments and return the floating point no
// spaces are allowed
//only frst number will returned unless its not a floating point no
parseFloat("10");
parseFloat("10.9999"); //Return same no
parseFloat("-23");
parseFloat("  10  ");
parseFloat("10 years");
parseFloat("years 10"); //NaN

// -------------------------------------------NUMBER OBJECT METHODS
// They can not be used on JS variables
// they belong to JS number object so only accessible by Number.method()
//
// -----------------------NUMBER.ISINTEGER()
// return true if no is an integer
Number.isInteger(10); //truee
Number.isInteger(10.2); //false

// --------------------------------NUMBER.ISFINITE()
// Return true if number is not infinity
//
Number.isFinite(3.15); //true

// ---------------------------------------NUMBER.ISNaN()
//Return true if input is not a number
console.log(Number.isNaN("john")); //false why?
// Checks if value is exactly the NaN value.
// It does not convert the value to a number first.
// So "john" is just a string — definitely not NaN.
// Therefore, the result is false.
console.log(isNaN("john"));
// isNaN("john") → "john" is converted to a number → Number("john") → NaN → so it returns true
console.log(Number.isNaN(88)); //false

// ----------------------------------------------NUMBER.ISSAFEINTEGER
// return true if a number is a safe integre
console.log(Number.isSafeInteger(10));
console.log(Number.isSafeInteger(10827482908198247872980));
// until This is safe: 9007199254740991

// ----------------------------------------------Number.parseFloat()
// Number.parseFloat() parses a string and returns a number.
// Spaces are allowed. Only the first number is returned unless it's not a floating point:
Number.parseFloat("10");
Number.parseFloat("10.332298"); // whole no will be returned
Number.parseFloat("10 20 30");
Number.parseFloat("10 years");
Number.parseFloat("years 10");

// ---------------------------------------------NUMER.parseINT()
// Number.parseInt() parses a string and returns a whole number.
// Spaces are allowed. Only the first number is returned:

Number.parseInt("-10");
Number.parseInt("-10.33");
Number.parseInt("10");
Number.parseInt("10.33");
Number.parseInt("10 20 30");
Number.parseInt("10 years");
Number.parseInt("years 10");

// --------------------------------------------NUMBER OBJECT PROPERTIES
// only accessible with Number.property

// Number.MAX_VALUE
// Number.MIN_VALUE
// Number.MAX_SAFE_INTEGER
// Number.MIN_SAFE_INTEGER
// Number.POSITIVE_INFINITY
// Number.NEGATIVE_INFINITY
// Number.NaN
