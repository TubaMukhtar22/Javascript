// BOOLEAN IN JAVASCRIPT
// Boolean is a primitive data typt that only have 2 values
// true, false
// boolean value is of an expression is base for
// all JS comparison aand condition
//
// KEY CHARACTERISTICS
// true and false are boolean data type
// they are writte without quotes
// written in lowercase

// very often in programming, we want data type that only represent one of two values
// true or false
//
//========================== COMPARISONS
// all comparison operators give boolean value as a result
// ==, !=, >, <
let x = 6;
console.log(x == 8);
console.log(x != 8);
console.log(x > 8);
console.log(x < 8);
// ================================CONDITIONS
//booleans are used in condition to determine the block of code to execute
const hour = new Date().getHours();
let greeting;

if (hour < 18) {
  greeting = "Good day";
} else {
  greeting = "Good evening";
}

// =============================LOOPS
// booleans are used in loops to determine the condition for looping
let i = 1;
let text = "";
while (i < 10) {
  text += i;
  i++;
}

// =====================VALUE
// value is always true
// like
// 100 is true
// 3.14 is true
// -15 is true
// "Hello" is true
// "false" is true
// (7 + 1 + 3.14) is true

// ==================EVERYTHING WITHOUT VALUE
// 0 is  false
// -0 is  false
// null is  false
// undefined is  false
// false is  false
// NaN is   false
// " " is false
