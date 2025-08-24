//  ------------------------MAP IN JAVASCRIPT
// object that store value as a key value pair
// where key can be of any datatype , the  difference from obj
// maps are iterable

// ------------------------HOW TO CREATE MAP
// passing array to new Map()
const books = new Map([
  ["horror", 200],
  ["fasinating", 120],
  ["comedy", 100],
  ["rommantic", 30],
]);
console.log(books);

// Create map method and use Map.set() to add values
// Create Map
const devices = new Map();
// use Map.set()
devices.set("mobile", 51);
devices.set("laptop", 11);
devices.set("earpods", 50);
devices.set("tablet", 57);
// set () can be used to change existing value of map
devices.set("earpods", 120);
console.log(devices);

// ----------------------------Get() MEthod
// get method get the value of a key input in it
// Syntax  mapname.get(key for which we have to get value)
console.log(devices.get("laptop"));

// -----------------------------------MAP ARE OBJECT
// typeof return object
console.log(typeof books);

console.log(books instanceof Map);

// JavaScript Objects vs Maps
// Differences between JavaScript Objects and Maps:
// Object                           	Map
// Not directly iterable	           Directly iterable
// Do not have a size property	       Have a size property
// Keys must be Strings (or Symbols)   Keys can be any datatype
// Keys are not well ordered	       Keys are ordered by insertion
// Have default keys	               Do not have default keys
