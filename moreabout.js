// different CONCEPT OF
//                        JAVASCRIPT
//
// ITERABLE ARE iterable objects
// can be iterated with for of loop

//________________________________________Iterable _______________________________________FOR OF LOOP
// for of loop iterate over elements of iterabel object
// SYNTAX
//  for (variable of iterable){
// code block to execute
// }

// ======================ITERATING------------------
// means looping over the sequence elements

// Here are some easy examples:
// Iterating over a String
// Iterating over an Array
// Iterating over a Set
// Iterating over a Map

// ---------------------OVER STRING--------------------
const myname = "TUBAMUKHTAR";
for (value of myname) {
  console.log(value);
}

// -------------------------over an Array--------------------------
const myarray = ["a", "v", "b", "l", "o"];
for (val of myarray) {
  console.log(val);
}

// -------------------------over a Set------------------------
const sub = new Set(["eng", "urdu", "maths", "bio"]);
for (let x of sub) {
  console.log(x);
}

// --------------------------over a Map------------------
const fruits = new Map([
  ["apples", 500],
  ["bananas", 300],
  ["oranges", 200],
]);

for (const x of fruits) {
  // code block to be executed
}

// _____________________________________________ITERABLE PROTOCOL _________________________________________
//it define that how to prodeuce sequence of values from object
// object become iterable if it use
// next() method
//                   next method return

// value =====next value return by iterator
// done  ===== true when there is no value to print

// -----------------------ITERATOR--------------------------
// must apply next() method
// provide standard way to access elements sequentially

// -============================      HELPER FUNCTIONS     ==========================================
// js allow a new set of iterator functions enhance funtionality of iterators

//                         ITERATOR.FROM()

// create iterable object from exiting iterable
const myiterator = Iterator.from([1, 2, 3, 4, 5, 5]);
for (y of myiterator) {
  console.log(y);
}

//                          FILTER() METHOD
// RETURN the new iterator
// containing values that pass a filter function
const Iterate = ["work", "line", "public", "pakora"];
const getvalue = Iterate.filter(myfunction);
console.log(getvalue);

function myfunction(item) {
  return item.startsWith("p");
}

//                            MAP() Method
// map method return the iterator that contain all elements transformed by map
const value1 = Array.from([1, 2, 6, 4, 7]);
const result = value1.map((item) => item * 2);
console.log(result);

//                           FLATMAP( ) METHOD
//what flatmap differ
// here flat convert multidimension to a single value

const value2 = [
  [1, 2],
  [3, 4],
  [7, 8],
];
const result2 = value2.flatMap((v) => v);
console.log(result2);

//--------------------- WHY flatmap fails

// const arr = [[1, 2], [3, 4]];
// / const result = arr.flatMap(x => x * 3);
// console.log(result); // [NaN, NaN]
// Why?
// x here is an array like [1, 2].
// [1, 2] * 3 is invalid → results in NaN

// -------------------------- Correct way for nested arrays:
// If you want to triple each number inside subarrays, use:

// js
// Copy
// Edit
// const arr = [[1, 2], [3, 4]];

// const result = arr.flatMap(x => x.map(y => y * 3));
// console.log(result); // [3, 6, 9, 12]

//------------------------------ Take( ) method
// take the no of elements specified in it
// .take(how much value to take)
const teachers = Iterator.from([1, 2, 3, 4, 6, 5, 6, 7]);
const result3 = teachers.take(3);
console.log([...result3]);
//or
// for (let t of result3) {
//   console.log(t);
// }

// why console.log(result3) dont work
// Iterator.from and .take() aren’t standard yet
// They come from the Iterator Helpers proposal in JavaScript.
// Most browsers don’t support them yet.
// Node.js only supports them in v22+ and even then you may need the --harmony-iterator-helpers flag.
// If your environment doesn’t support these features, Iterator.from will be undefined and .take() will throw an error.

// 2. .take() returns another iterator, not an array
// When you do this:

// js
// Copy
// Edit
// const result3 = teachers.take(3);
// console.log(result3);
// You’ll get something like:

// Iterator {}
// because console.log() is just printing the iterator object — it doesn’t automatically consume it

//------------------------------ drop( ) method
// drop the no of elements specified in it
// .drop(how much value to drop)
const teacher = Iterator.from([1, 2, 3, 4, 6, 5, 6, 7, 11, 21, 22]);
const result4 = teacher.drop(5);
// or
for (let r of result4) {
  console.log(r);
}
// console.log([...result4]);

//------------------------------------find() method
const no = Iterator.from([2, 1, 3, 4, 28, 11]);
const result5 = no.find((n) => n > 18);
console.log(result5);

// ---------------------------------Reduce() method
// reducer function against accumultor and each element to return single value from all elements

const num = Iterator.from([33, 3, 2, 5, 11]);
const result6 = num.reduce(mifunc);
console.log(result6);

function mifunc(total, n) {
  return total + n;
}

// ----------------------------------Every() method
// return true if all elements satisfy a test condition
const all = Iterator.from([
  ["apple", 12],
  ["orange", 12],
  ["pineapple", 12],
  ["date", 12],
]);
const result7 = all.every(myfun);
console.log(result7);
function myfun() {
  for (let u of all) {
    return u == 12;
  }
}
// The “matter” (the hidden trap) in your code is that you’re trying to iterate
// the same iterator twice at the same time — once through .every() and once inside your myfun function’s for...of.

// all is not an array.
// It’s a one-use iterator — once you start iterating, it moves forward and cannot go back
// every(myfun) starts
// .every() is itself an iterator consumer:
// It takes the first value from all → ["apple", 12]
// Passes it into your myfun() as an argument (but you didn’t use the argument)

// =================================The main problems
// Iterator double-consumption
// .every() is already consuming all.
// Your inner for...of is also consuming it, so they interfere.

// Immediate return in the loop
// You return on the first iteration, so your loop never checks all elements anyway.

// Wrong equality check
// u is an array like ["orange", 12], so u == 12 is false.

// ----------------------------------SOLVED THE PROBLEM
const all1 = Iterator.from([
  ["apple", 12],
  ["orange", 12],
  ["pineapple", 12],
  ["date", 12],
]);

const result8 = all1.every(([fruit, num]) => num === 12);
// destructure map [fruit,num] as ["apple",100]
console.log(result8); // true

// When .every() gives you an element like ["apple", 12],
// [fruit, num] instantly unpacks it into fruit = "apple", num = 12.
// No need to do x[0] or x[1].

// No nested iteration
// .every() itself handles iterating through all.
// You don’t start another for...of inside the callback.
// This means you consume the iterator once, in a clean single pass.

// Clear comparison

// You compare num === 12 directly, which returns true or false.

// .every() stops if it finds false; otherwise, it returns true.

// -------------------------SOME() method
// return true if atleast one pass the function , remember
// we use Iterator.from
// it return iterator which give one time iterating object
const clue = Iterator.from([
  ["books", 5],
  ["notebooks", 7],
  ["pencil", 1],
  ["pen", 2],
]);
const result9 = clue.some(([stationary, n]) => n === 5);
console.log(result9);

// ---------------------------FOR EACH() method
const myIterator = Iterator.from("123456789");

// Iterate over all elements
let w = [];
const result10 = myIterator.forEach((x) => w.push(x * 2));
// foreach never return something , it just
// get value
// and run function on each
// so important to store it elsewhere
console.log(w);

// ______________________________________________TYPE OF CONCEPT___________________________________________________
// typeof return the data type of variable

// Primitive Data Types
// In JavaScript, a primitive value is a single value with no properties or methods.

// JavaScript has 7 primitive data types:
// string
// number
// boolean
// bigint
// symbol
// null
// undefined

typeof "John"; // Returns string
typeof ("John" + "Doe"); // Returns string
typeof 3.14; // Returns number
typeof 33; // Returns number
typeof (33 + 66); // Returns number
typeof true; // Returns boolean
typeof false; // Returns boolean
typeof 1234n; // Returns bigint
typeof Symbol(); // Returns symbol
// typeof x;
typeof null;

// Complex Data Types
// A complex data type can store multiple values and/or different data types together.
// JavaScript has one complex data type:
// object
// All other complex types like arrays, functions, sets, and maps are just different types of objects.
// The typeof operator returns only two types:
// object
// function

typeof { name: "John" }; // Returns object
typeof [1, 2, 3, 4]; // Returns object
typeof new Map(); // Returns object
typeof new Set(); // Returns object

typeof function () {}; // Returns function

// ----------------------------How to Recognize an Array
// How to know if a variable is an array?
// ECMAScript 5 (2009) defined a new method for this: Array.isArray():
// Create an Array
const frui = ["apples", "bananas", "oranges"];
Array.isArray(frui);

// =-----------------------------Difference Between Undefined and Null
// undefined and null are equal in value but different in type:

typeof undefined; // undefined
typeof null; // object

null === undefined; // false
null == undefined; // true

// -------------------------TYPEOF undefined
// typeof undefined is undefined
let car;
typeof car;
// Empty Values
// An empty value has nothing to do with undefined.

// An empty string has both a legal value and a type.

// Example
// let car = "";
// typeof car;

// ------------------------------The constructor Property

//The constructor property returns the constructor function for all JavaScript variables.
// Returns function Object() {[native code]}:
// {name:'John',aage:34}.constructor;

// // Returns function Array() {[native code]}:
// [1,2,3,4].constructor

// // Returns function Date() {[native code]}:
// new Date().constructor

// // Returns function Set() {[native code]}:
// new Set().constructor

// // Returns function Map() {[native code]}:
// new Map().constructor

// // Returns function Function() {[native code]}:
// function () {}.constructor

"john".constructor +
  "<br>" +
  (3.14).constructor +
  "<br>" +
  false.constructor +
  "<br>" +
  1234n.constructor +
  "<br>" +
  {}.constructor +
  "<br>" +
  [].constructor +
  "<br>" +
  new Date().constructor +
  "<br>" +
  new Set().constructor +
  "<br>" +
  new Map().constructor +
  "<br>" +
  function () {}.constructor;

// ===+++++++++++++++++++++++++TOSTRING() Method
//   The JavaScript toString() method converts a variable (or a value) to a string.
// It is a built-in method for many data types, including numbers, arrays, dates, and objects.
// The method is useful for:
// Converting data to a readable format for display
// Ensuring type compatibility when a string is required
// Customizing objects other user interfaces
// Customizing objects for debugging

//_________________________________________JavaScript Array toString()______________________________________
//When used on an array, toString() returns the array elements as a comma separated string.

const fr = ["Banana", "Orange", "Apple", "Mango"];

let myList = fr.toString();

// ----------------------------JavaScript Date toString()
//When used on a date, toString() returns a human-readable date and time string.
// Convert a date object to a string:

const d = new Date();
let text = d.toString();
console.log(text);

// -------------------------------JavaScript Number toString()
//When used on a number, toString() returns the number as a string.

let x = 123;
let text1 = x.toString();
console.log(text1);

// --------------------JavaScript Function toString()
// When used on a function, toString() returns the source code of the function as a string

// -------------------------JavaScript Object toString()
// When used on an object, toString() an object returns "[object Object]".
// To provide a meaningful string representation, it can be overridden in the object definition:
let person = {
  firstname: "John",
  lastname: "Doe",
};
let text3 = person.toString();
console.log(text3);

// ____________________________________________TYPE CONVERSION______________________________________________
// JavaScript variables can be converted to a new variable and another data type:

// By the use of a JavaScript function
// Automatically by JavaScript itself

//+++++++++++++++++++++++++++++ string to number

// ---------------------------using Number() method
let n = "8899";
console.log(n);
console.log(typeof n);
console.log(Number(n));
// does not change its type
console.log(typeof n);
console.log(Number(" "));
console.log(Number("john")); //NaN

// Method	Description
// Number()     	Returns a number, converted from its argument
// parseFloat() 	Parses a string and returns a floating point number
// parseInt()	    Parses a string and returns an integer

// -------------------------------UNARY OPERATOR
// can be used to convert variable to a number
// as needed
let e = 3;
let t = "4";
let r = e + t;
console.log(r);

// let e = 3;
// let t = "john ";
// let r = e + t;
// // console.log(r);

//  ++++++++++++++++++++++++++++ Number to String
// can be converted as
// ---------------------------String(no to be converted)
console.log(String(3.14));
console.log(String(10 + 22));
// ---------------------------toString()
// num.toString()
let o = 99;
console.log(o.toString());
(3.14).toString();

// Method	Description
// toExponential()	Returns a string, with a number rounded and written using exponential notation.
// toFixed()	Returns a string, with a number rounded and written with a specified number of decimals.
// toPrecision()	Returns a string, with a number written with a specified length

// ++++++++++++++++++++++++++++++++++++ Dates to Number
// same as before
// -------------using Number() method
const da = new Date();
console.log(Number(da));

// date method   getTime() does the same
const dat = new Date();
console.log(da.getTime());

// +++++++++++++++++++++++++++++++++++++  Date To String
// its conversion is done by using String() method
const mybday = new Date();
console.log(String(mybday));

// using toString done the same
const mybrday = new Date();
console.log(mybrday.toString());

// ++++++++++++++++++++++++++++++++++++ Boolean to Number
// using Number() method
// can convert the boolean to number

console.log(Number(true));
console.log(Number(false));

// +++++++++++++++++++++++++++++++++ Boolean To String
// String method is used to convert boolean to string
console.log(String(true));
console.log(String(false));
// --------------------------ToString method does the same
console.log(true.toString());
console.log(false.toString());

// ______________________________________DESTRUCTURING________________________________________________
// unpack object properties or array elements into variables, does not change orignal object
// unpack array and other literals
// from 421 person object i want to make 2 variables
let { firstname: name, lastname } = person; //incase we want to name our variable from frstname to name this can be done as
// {frstname:name}, this assign new name to our variable
// now these 2 are variables and we can use them as variables
console.log(name); //contain frstname value from person
// order does not matter
// can be let { lastname, firstname: name };
// still frstname store in second variable John
console.log(lastname);
// array can be:
// let [firstName, lastName] = person;
// we can also set dafault values
// like
//              let { firstname: name, lastname ,country= "US"} = person;

// ---------------------------------String Destructuring
// as string is iterable we can also destructure the string
const myName = "TUBA MUKHTAR";
let [a1, a2, a3, a4, a5, a6, a7, a8, a9] = myName;
console.log(a1);
console.log(a2);
console.log(a3);
console.log(a4);
console.log(a5); //this got space
console.log(a6);
console.log(a7);
console.log(a8);
console.log(a9);

// -------------------------------------Array Destructuring
const myFruits = ["banana", "apple", "mango", "grapes"];
// to skip the value mango we just have to use a single place
// now we skip mango
let [fruit4, fruit5, , fruit7] = myFruits;
console.log(fruit4);
console.log(fruit5);
console.log(fruit7);

// -------------------ACCESSING FROM SPECIFIC INDEX OF ARRAY
// we can access values from specific index of array
const myfellows = ["malaika", "mahnoor", "tuba", "wrda", "zainab"];
let { [0]: member1, [2]: member2, [4]: member3 } = myfellows;
console.log(member1);
console.log(member2);
console.log(member3);

// ------------------------REST Property
// ...rest will store all remaining values in new array
const letters = ["a", "b", "c", "d", "e", "f", "g"];
let [l1, l2, l3, ...rest] = letters;
console.log(l1);
console.log(l2);
console.log(l3);
console.log(rest);

// -----------------------DESTRUCTURE THE MAPS
// map can be destruture using for of loop
const myMap = [
  ["apple", 400],
  ["peas", 100],
  ["avocado", 200],
];
let mtext = "";
for (let [key, value] of myMap) {
  mtext = key + " is " + value;
  console.log(mtext);
}

// -------------------------JAVASCRIPT SWAPPING
// we can just swap the destructure values
let fName = "John";
let lName = "Doe";

// Destructuring
[fName, lName] = [lName, fName];
console.log(fName); //give Doe
console.log(lName);

const meMyself = {
  mfname: "Tuba",
  mlname: "Mukhtar",
};
// we can't do it with our object
// as mfname and mlname are two properties of obj not independant varibles so

// [mfname, mlname] = [mlname, mfname];
// can't access the values without object refernce
// let temp = meMyself.mfname;
// meMyself.mfname = meMyself.mlname;
// meMyself.mlname = temp;
// // now values are change
// console.log(meMyself);
// now we can do it
// now can do it
[meMyself.mfname, meMyself.mlname] = [meMyself.mlname, meMyself.mfname];
console.log(meMyself);

// ________________________REGEXP____________________________________
// Regular expression is a sequence of characters to make search pattern
// Regex is a shorthand for regular expression
// ------------------REXEXP--------------------
// an object in javascript that is used to
// handle Regular Expression

// RegExp are be used for:

// Text searching
// Text replacing
// Text validation

let t1 = "Visit  W3Schools";
// do a case insensitive search for W3Schools
let s1 = t1.search(/w3schools/i);
console.log(s1);

// --------------------Regular Expression----------------
//  pattern/modifier flag; whole is a regular exp
//  /w3schools/i is a regular expression
//  w3schools is pattern
//  /i is a modifier flag

// USED WITH STRING METHODS
// match(regex)       return an array of results
// search(regex)      return index of frst match
// replace(regex)     return new string

// ------------------------------STRING MATCH()
let t2 =
  "Visit W3schools they also have their official website named W3schools";
// let s2 = t2.match(/W3Schools/i);
// .match(/pattern/i) → returns a detailed match object (with index, input, etc.).
//  this give just frst match , to match all we use g
let s2 = t2.match(/W3Schools/gi);
console.log(s2);

// ----------------------------------STRING REPLACE()
// Replace a string with other one
let t3 = "Visit Microsoft";
let s3 = t3.replace(/Microsoft/i, "W3schools");
console.log(s3);

// _______________________________REXEXP ALTERATion()   (OR)______________________________
// altertion is represented with |
// so alteration matches any of alternative spread with |
let t4 = "BLACK, YELLOW, SKIN ,PURPLE, PINK , WHITE, WINE";
let s4 = t4.match(/black|yellow|red/gi);
console.log(s4);

// JavaScript Regex Flags
// /pattern/flags
// Regular expression flags are parameters that can modify how a pattern is used, such as making it case-insensitive or global.

// These are the most common:

// Flag	Description
// /g	Performs a global match (find all)
// /i	Performs case-insensitive matching
// /u	Enables Unicode support (new 2015)

// ______________________________________REXEXP Metacharacters___________________________
// characters with specail meanings
// used for special things like for matching the
// \w   match word
// \s   match space
// \d    match digit

let t5 = "give me my 5000 rupees that you took from me on 2/5/2024";
let s5 = t5.match(/\d/g);
// to match words
let s6 = t5.match(/\w/g);
console.log(s5);
console.log(s6);

// __________________________________REXEXP QUANTIFIERS_____________________________________
// tell the quantity of any character or expression to match
// like
// x*       match 0 or more matches of x
// x?      match 0 or one occurrence of x
// x{n}     matches n occurrence of x
let t6 = "1, 100 or 1000?";
let s7 = text.match(/10?/g);
// A global search for "1", followed by zero or more "0" characters:
console.log(s7);

// _______________________________REXEXP Expression Assertions_______________________
// matches the bounderies and lookarounds
// Boundaries can be string or word
// lookarounds check for look ahead or behind

// ^       String boundry       match the beginning of string
// $       String boundry       matches the end
// \b      Word boundry        matches the beginning or end of word
// return true or false

let pattern = /^W3schools/;
let pattern1 = /W3schools$/;
let t7 = "Visit W3schools";

let s8 = pattern.test(t7);
let s9 = pattern1.test(t7);
console.log(s8);
console.log(s9);

// _____________________________CHARACTER CLASS OF REXEXP______________________________
// character classes are the character enclosed in [] brackets
// A character class matches any character from a set within brackets.

// These are the most common:

// Class	Description
// [a]	Matches the character between the brackets
// [abc]	Matches all characters between the brackets
// [a-z]	Matches all characters in the range from a to z
// [0-9]	Matches all characters in the range from 0 to 9

let t8 = "More than 10007 times";
let s10 = t8.match(/[0-9]/g);
console.log(s10);

// _____________________________________JAVASCRIPT ERRORS______________________________________________
// JS error occur
// The try statement defines a code block to run (to try).
// The catch statement defines a code block to handle any error.
// The finally statement defines a code block to run regardless of the result.
// The throw statement defines a custom error.

// when running the JS code many errors can occur
// dur to programmer , error due to wrong point
// try {
//   Block of code to try
// }
// catch(err) {
//   Block of code to handle errors
// }

// In this example we misspelled "alert" as "adddlert" to deliberately produce an error:
try {
  adddalert("sorry");
} catch (err) {
  console.log(err.message);
}

// when error occur js stop and show error message
// this is called JS THROW EXCEPTION

// -------------------------------------THROW STATEMENTS
// allow to make custom errors
// If you use throw together with try and catch, you can control program flow and generate custom error messages
//  throw "too big";

// try {
//     if(x.trim() == "") throw "empty";
//     if(isNaN(x)) throw "not a number";
//     x = Number(x);
//     if(x < 5) throw "too low";
//     if(x > 10) throw "too high";
//   }
//   catch(err) {
//     message.innerHTML = "Input is " + err;
//   }
// -----------------------------------HTML VALIDATIONS

// modern browsers uses js,  build-in HTML validation
// that earlier the rules for input value
// <input id="2" type="number" min="5" max="10">

//-------------------------------------------Final statements
// try {
//   Block of code to try
// }
// catch(err) {
//   Block of code to handle errors
// }
// finally {
//   Block of code to be executed regardless of the try / catch result
// }

// _____________________________________JS SCOPE__________________________________________
// Block Scope
// Function Scope
// Global scope

// ______________________________________JS HOISTING__________________________________________
// Hoisting is JavaScript's default behavior of moving all declarations
//  to the top of the current scope (to the top of the current script or the current function)

// KEY POINTS:
// variables declared with var can be used before they are declared, bcz it's value is assigned undefined
// variables declared with let and const  can't used ,bcz their values are assigned as uninitialized
// cause reference error
// Using a const variable before it is declared, is a syntax error, so the code will simply not run.
// JS only hoisted the declaration , not initialization
// Example1
b = 6;
console.log(b);
var b;

// Example2
// console.log(g);
// let g;                            //cause Reference Error
// console.log(pg);
// const pg;                        //cause Reference Error

// Example3
// carName = "Volvo";
// const carName;                       //not run

// Example4
var c = 3;

console.log("x is :" + c + " ,v is :" + v);
var v = 99;
// v comes undefined , as initializations are not hoisted but declaration do
