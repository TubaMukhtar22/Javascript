// SET IN JS
//collection of unique values
// each value come at once

// ------------------------HOW TO CREATE SET
// 1--values in a set can be added by passing an array in new Set() method

const fruits = new Set(["apple", "banana", "grapes", "avocado"]);
console.log(fruits);

// or by making empty set and adding values using add() method
const fruit = new Set();

console.log(fruit);
// add value to set
fruit.add("ginger");
// adding same value multiple times , only frst will be added
fruit.add("garlic");
fruit.add("garlic");
fruit.add("garlic");
fruit.add("garlic");
fruit.add("garlic");
fruit.add("garlic");
fruit.add("tomatoes");
fruit.add("potatoes");
console.log(fruit);

//  -------------------ADD VARIABLE IN SET

const letters = new Set();

console.log(letters); //give size 0
// create variables
const a = "a";
const b = "b";
const c = "c";
const d = "d";
// add variable to set
letters.add(a);
letters.add(b);
letters.add(c);
letters.add(d);
console.log(letters);

// ------------------------LISTING ELEMENTS
// we can list elements of set using for of loop
const letter = new Set(["a", "b", "c", "d", "e"]);
// for of get the value
for (let x of letter) {
  console.log(x);
}

// -------------------------Sets are Objects
// typeof returns object:

console.log(typeof letters); // Returns object

// instanceof Set returns true:
// letters instanceof Set;
