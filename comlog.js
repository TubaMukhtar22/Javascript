// --------------------------------COMPARISON & LOGICAL OPERATION
// both comparison and logical opertion return
// true or false

// ----------------------------COMPARISON
// == for equal value, === equal value and type
let y = 4;
// ==
console.log(y == 8);
console.log(y != 8);
// ===
console.log(y === "4");
console.log(y !== 8);
// > or <
console.log(y > 10);
console.log(y < 10);
// >= or <=
console.log(y >= 8);
console.log(y <= 6);
//
// USE:
// use in condition statements to compare value and take action
var age;
if (age < 18) text = "Too young to buy alcohol";

// ----------------------CONDITION TERNARY OPERATOR
// variablename= (consition)? value1 : value2
// conditional operator that assign variable, a value based on condition
// if true then value1 is executed
let voteable = age < 18 ? "Too young" : "Old enough";

// ----------------------------------UNEXPECTED VALUE
// when compare no and string js convert string to number
// empty string convert to 0
// A non-numeric string converts to NaN which is always false.
// When comparing two strings, "2" will be greater than "12", because (alphabetically) 1 is less than 2

// 2 < 12    	true
// 2 < "12"	    true
// 2 < "John"	false
// 2 > "John"	false
// 2 == "John"	false
// "2" < "12"	false
// "2" > "12"	true
// "2" == "12"  false

// -------------------------------NULLISH COALESCING OPERATOR ??
// Return the frst variable or value if not "null" or undefined
// else return second value
let value = null;
let value2 = 32;
let res = value ?? value2;
console.log(res);

// -----------------------------------OPTIONAL CHAINING OPERATOR
// ?.
// return undefined if object is null or undefined
// except throeing error

// create an obj
const obj = {
  frstName: "Tuba",
  lastName: "Mukhtar",
  age: 22,
};
console.log(obj?.color);

// -----------------------------CONDITIONAL OPERATIONS
//  perform different actions based on conditions
// conditional statements
// else, if , else if
// if =  specify the block of code to run, if condition is true
// else= specify the block of code to execute , if condition is false
// else if= specify the block of code to run/test the condition,  if frst condition is false
// switch= specify the alternative block of code to be executed

//----------------------------------- IF  CONDITION----------------------------------------

// Use the if statement to specify a block of JavaScript code to be executed if a condition is true.

// Syntax
// if (condition) {
//   //  block of code to be executed if the condition is true
// }

// ---------------------------------The ELSE Statement

// Use the else statement to specify a block of code to be executed if the condition is false.

// if (condition) {
//   //  block of code to be executed if the condition is true
// } else {
//   //  block of code to be executed if the condition is false
// }

// --------------------------------The ELSE IF Statement

// Use the else if statement to specify a new condition if the first condition is false.

// Syntax
// if (condition1) {
//   //  block of code to be executed if condition1 is true
// } else if (condition2) {
//   //  block of code to be executed if the condition1 is false and condition2 is true
// } else {
//   //  block of code to be executed if the condition1 is false and condition2 is false
// }

// If time is less than 10:00, create a "Good morning" greeting, if not, but time is less than 20:00, create a "Good day" greeting, otherwise a "Good evening":

// if (time < 10) {
//   greeting = "Good morning";
// } else if (time < 20) {
//   greeting = "Good day";
// } else {
//   greeting = "Good evening";
// }

// --------------------------SWITCH STATEMENTS-------------------------------

// execute the different block of code/different actions, based on diff condition

// Syntax
// switch(expression) {
//   case x:
//     // code block
//     break;
//   case y:
//     // code block
//     break;
//   default:
//     // code block
// }

// The switch expression is evaluated once.
// The value of the expression is compared with the values of each case.
// If there is a match, the associated block of code is executed.
// If there is no match, the default code block is executed.

let day;
switch (new Date().getDay()) {
  case 0:
    day = "Sunday";
    break;
  case 1:
    day = "Monday";
    break;
  case 2:
    day = "Tuesday";
    break;
  case 3:
    day = "Wednesday";
    break;
  case 4:
    day = "Thursday";
    break;
  case 5:
    day = "Friday";
    break;
  case 6:
    day = "Saturday";
    break;
  default:
    // The default keyword specifies the code to run if there is no case match:
    // does not have to be the last case ,can be written at frst
    day = "invalid day";
}
console.log(day);

// When JavaScript reaches a break keyword, it breaks out of the switch block.
// This will stop the execution inside the switch block.
// It is not necessary to break the last case in a switch block. The block breaks (ends) there anyway
// If you omit the break statement, execution will continue
// to the next case regardless of whether its condition matches

// switch (new Date().getDay()) {
//   case 4:
//   case 5:
//     text = "Soon it is Weekend";
//     break;
//   case 0:
//   case 6:
//     text = "It is Weekend";
//     break;
//   default:
//     text = "Looking forward to the Weekend";

// IMP NOTES
// if multiple cases matches only frst match is returned
// if no case match it go to DEFAULt value
// if there is no DEFAULT value ,then execute the next block of code after switch

// Strict Comparison
// Switch cases use strict comparison (===).
// The values must be of the same type to match.
// A strict comparison can only be true if the operands are of the same type.
// In this example there will be no match for x:
// Example

// let x = "0";
// switch (x) {
//   case 0:
//     text = "Off";
//     break;
//   case 1:
//     text = "On";
//     break;
//   default:
//     text = "No value found";
// }
