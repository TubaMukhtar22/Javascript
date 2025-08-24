// objects better than array

//  [A CONFUSION POINT]
// EVERYTHING IN A JAVASCRIPT IS AN OBJECT
//WHAT we know is that array is an object
// string is an object
// WHAT ABOUT FUNCTIONS?
// This part is a bit confusing in javascript
// in javascript function is also a function but, but if we want we can use it as an object like for example
function multiby5(num) {
  return num * 5;
}
// using like object
multiby5.power = 2;
console.log(multiby5(5));
console.log(multiby5.power);
// yes it will return 2
// BUT DOT PROPERTY IS USED ONLY IN OBJECT
// thats why we call function is also an object

// reference type
// have key value pair
// don't have indexes
// creating object(also object literal)
// can also store array in object
let key = "email";
// -++++++++++++++++++++++++++ OBJECT LITERAL +++++++++++++++++++++++++++++++++
// OBJECT LITERAL means storing a list of key/value pairs inside curly braces
// wanted to use email as key and give it a value
const person = {
  name: "Tuba",
  subject: "CS",
  age: 22,
  hobbies: ["sleeping", "coding", "sleeping"],
};
console.log(person);
console.log(typeof person);
// making email as key in our person object
person[key] = "toobamukhtar121@gmail.com";
console.log(person);
//   +++++++++++++++++++++++++ ACCESSING data/PROPERITES form object
console.log(person.name);
console.log(person.hobbies);
// 2- another way to access key(property)
// known as Bracket Notation
console.log(person["subject"]);
// 3- another way to access the property
// this is known as expression
let x = "name";
console.log(person[x]);
// keys also known as property
// like name ,age property of person object
// adding key vlaue pairs to object
person.gender = "female";
console.log(person);
// adding by bracket notation
person["uni"] = "UOE";
console.log(person);
//  +++++++++++++++++++++++++++++++ DELETING THE PROPERTIES
// delete keyword can delete the property from an object
// delete person.age;
// The delete keyword deletes both the value of the property and the property itself

//                 --------------------WHY WE NEEED BRACKET NOTATION---------------------
// JS don't allow spaces
// if we want to name a key as "person GPA" not person GPA
// we have to write it as string
// and to access it
// we have to use bracket notation
// like
// person["person GPA"];
// otherwise error generated

// +++++++++++++++++++++++++++++++++++  New KEYWORD IN OBJECTS +++++++++++++++++++++++++++++++++
// WE can also create object using new keyword
const person2 = new Object({
  name: "Tuba",
  subject: "CS",
  age: 22,
  hobbies: ["sleeping", "coding", "sleeping"],
});
// but we don't use it bcz literal is more simple to use

//  ______________________________________________ OBJECT METHODS __________________________________________________
// +++++++++++++++++++++++++++++++++++ OBJECT.CREATE() ++++++++++++++++++++++++++++++++++++++++++++
// this object.create create new object from existing object
const people = {
  frstName: "Hamad",
  lastName: "Mukhtar",
};
console.log(people.frstName);
// create new object
const man = Object.create(people);
man.frstName = "Hamza";
console.log(person.frstName + " " + man.frstName);

//  +++++++++++++++++++++++++++++++++ OBJECT.fromEntries() ++++++++++++++++++++++++++++++++++

// this is opposite to object.entries which convert an object into array with [key,value] pairs
// Object.fromEntries convert an iterable like array, map into object with keyvalue pair like in object
// like key: "value";
const fruite = [
  ["apples", 300],
  ["pears", 900],
  ["bananas", 500],
];

const myOb = Object.fromEntries(fruite);
console.log(myOb);
// shown as
// {apple:300,pears: 900,bananas: 500}

const array = [
  ["apple", 300],
  ["mango", 500],
  ["banana", 40],
];
// creating object from array
const myObj = Object.fromEntries(array);
console.log(myObj);
// show as
// {apple: 300, mango: 500, banana: 40}

// converting again into array
const backtoarray = Object.entries(myObj);
console.log(backtoarray);
// shown as

// 0: (2) ['apple', 300]
// 1: (2) ['mango', 500]
// 2: (2) ['banana', 40]
// length: 3
//
// AS we talk about iterable , its means Map can also come
const myMap = new Map([
  ["apples", 300],
  ["pears", 900],
  ["bananas", 500],
]);
const ob = Object.fromEntries(myMap);
console.log(ob);
// { apples: 300, pears: 900, bananas: 500 }

// ++++++++++++++++++++++++++++ OBJECT.assign() ++++++++++++++++++++++++++++

// this means assigning the properties of one or more objecs to the target object
const developer = {
  frstName: "Talha",
  skills: "Frontend Developer",
};
// but if two properties are same it only show the one that is last
const Manager = {
  frstName: "Alex",
  job: "Manager",
};
// const Object=Object.assign(Tagrget, Source)
//target === get the properties from source ,
// but if both have same properties last will win
// here manager is source that copy it's properties to target object
const targetObj = Object.assign(developer, Manager);
console.log(targetObj);
// means frstName: Alex will be printed not the Talha

// ++++++++++++++++++++++++++++++ OBJECT.ENTRIES ++++++++++++++++++++++++++++++++++++++++
// create an array of key, value pairs from the object
const person3 = {
  firstName: "John",
  lastName: "Doe",
  age: 50,
  eyeColor: "blue",
};

let gettext = Object.entries(person3);
console.log(gettext);

// Returns an array of the keys of an object
// Object.keys(object)

// Returns an array of the property values of an object
// Object.values(object)

// +++++++++++++++++++++++++ OBJECT. groupby() ++++++++++++++++++++++++++++++++++++++++++++++
// object.groupby is used to group object based on some condition
// this take array value,or whole array as input along with function we use to make groups
// it return an object where
// keys are value by which we want to separate array items
// "values" are array elements satisfying those keys

const numarray = [1, 2, 3, 4, 5, 6, 7];
// wanted to group as even :odd so function is
function iseven(num) {
  return num % 2 == 0 ? "even" : "odd";
}
// even and odd will be the keys of our new object
const aObj = Object.groupBy(numarray, iseven);
console.log(aObj);

const fruita = [
  { name: "apples", quantity: 300 },
  { name: "bananas", quantity: 500 },
  { name: "oranges", quantity: 200 },
  { name: "kiwi", quantity: 150 },
];

// Callback function to Group Elements
function myCallback({ quantity }) {
  return quantity > 200 ? "ok" : "low";
}

// Group by Quantity
const result = Object.groupBy(fruita, myCallback);
console.log(result);

// if we use function more({quantity})
// why we use{} inside function parameter
// HERE IS THE ANSWER
// If you write function myCallback(fruit) { ... }, then inside you would access fruit.quantity.
// By writing function myCallback({ quantity }) { ... }, you’re telling JS:
// “Take the quantity property out of the object, and make it directly available as a variable named quantity.”
// we are saying js that take directly the quantity property of my object which may have other property as wel
//             --------------------------------------ITERATE OBJECT-----------------------------

// Using FOR ..IN LOOP
// loop through the properties of an object
const student = {
  name: "HAMMAD",
  class: "12th",
  age: 18,
};
// two ways to iterate object
//1---- for in loop
for (let i in student) {
  // just get the keys
  // console.log(i);
  // for key values also
  console.log(student[i]);
  //   for key value pair
  console.log(`${i} : ${student[i]}`);
  //   another way to do the same
  // console.log(i,":",student[i]);
}
//  2---------  Object.keys
console.log(Object.keys(student));
// get the keys as array
console.log(typeof Object.keys(student));
// give Object as typeof array is also an Object
// to check if it is arrya we use a method known as Array.isArray
let val = Array.isArray(Object.keys(student));
console.log(val); //give true or false
// then use for loop
for (let j of Object.keys(student)) {
  console.log(j);
  //   get the keys only
  console.log(student[j]);
  //   get the values
}
// same way we use Object.values
// it get the values from object

//  ++++++++++++++++++++++++++ NESTED OBJECTS ++++++++++++++++++++++++++++++++++++++
// We can access the nested object using the dot notation
const showRoomOwner = {
  name: "ahmad",
  age: 45,
  myCars: {
    car1: "Rolls Roys",
    car2: "Toyota",
    car3: "Bugati",
  },
};
// accessing the car2 from object
console.log(showRoomOwner.myCars.car2);
// can be
// console.log(showRoomOwner.myCars.["car2"]);
// console.log(showRoomOwner["myCars"]["car2"]);

//  +++++++++++++++++++++++++++++  OBJECT METHODS ++++++++++++++++++++++++++++++++++
// methods are the actions performed on objects
//methods are function definations stored as property value
const pers = {
  firstName: "Tuba",
  lastName: "Mukhtar",
  id: 5566,
  fullName: function () {
    return this.firstName + " " + this.lastName;
  },
};
// objectName.methodName()
// If you access the fullName property without (), it will return the function definition:
console.log(pers.fullName());
// ADDING method to object
pers.goodname = function () {
  return this.firstName.toUpperCase();
};
console.log(pers.goodname());
// In the example above, this refers to the person object:
// this.firstName means the firstName property of person.
// this.lastName means the lastName property of person.
//         ----------------------------------COMPUTED PROPERTIES-----------------------------
const k1 = "objkey1";
const k2 = "objkey2";

const value1 = "myvalue1";
const value2 = "myvalue2";

// have to make obj like
// obj ={"objkey1":"myvalue1"
// }
const obj = {
  [k1]: value1,
  [k2]: value2,
}; //known as computed properties
console.log(obj);

// ------------Alternative
const obj1 = {};
obj1[k1] = value1;
obj1[k2] = value2;
console.log(obj1);

//          ------------------------SPREAD OPERATOR IN OBJECTS---------------------------------
// ...OBJ TO SPREAD
//spread only work with string
//{..."abc"} ->  {"a","b","c"} spread even single string
// {..."1237448759834"}  -> {"1","2","3","4","4","8","7","5","9","8","3","4",}
const st1 = {
  // any object do not have 2 same keys last override the frst one
  name: "mhm",
  age: 20,
  marks: 78,
};
const st2 = {
  // any object do not have 2 same keys last override the frst one
  name: "hamad",
  //   name key override each other when spread in new object
  age1: 18,
  marks1: 90,
};
// Spread operator
const newobj = { ...st1, ...st2, topper: "hmad" };
console.log(newobj);
// spread operator with string
const s = { ..."abc" }; //make 0 as key ,"a" as value
console.log(s);
// same with array
const a = { ...["item1", "item2"] }; //make 0 as key ,"item1" as value
console.log(a);

//               ------------------------OBJECT DESTRUCTURING-----------------------------
const band = {
  bandName: "led zeppelin",
  famousong: "heaven",
  year: 1989,
  closed: 2002,
};
// Simple way to access the values
let var1 = band.bandName;
let var2 = band.famousong;
console.log(var1);
console.log(var2);
// obj destructuring

//by default make the key name as variable name as
// let { bandName, famousong , country:"Banglore"} = band;
// here bandName and famousong are two variables whose value come from band object
// console.log(bandName);

// But if want we want to give other name to our variables known as PROPERTY ALIAS
let { bandName: var3, famousong: var4, ...rest } = band;
// here var3 and var4 are two variables whose value come from bandName and famousong from band object
// rest have the rest properties
console.log(rest);
// console.log(bandName); //give error
console.log(var3);

//             -------------------OBJECT IN ARRAY------------------
//      Most used in real world application
// if we want to store many users info in array we use obj in array
const users = [
  { user_id: 1, name: "Tuba", marks: 99 },
  { user_id: 2, name: "Hamza", marks: 98 },
  { user_id: 3, name: "Maham", marks: 100 },
  { user_id: 4, name: "Hammad", marks: 104 },
];
//now iterate
for (let user of users) {
  console.log(user.name);
  console.log(user);
}

//                 ---------------NESTED DESTRUCTURING----------------------------
// as we want to destructure array we use
const [user1, user2, user3, user4] = users;
//the variable user1,2,3,4 have our objects
console.log(user2);
// But if i want name from frst obj and marks of last one then
//as we are destructuring our objects from array
// and from our objects our values so
let [{ name: user1name, user_id }, , , { marks: user4marks }] = users;
// now there are two variable name that is Tuba from 1st obj
// we skipped 2nd and 3rd
//then marks variable has value marks=104
console.log(user_id);
console.log(user1name);
console.log(user4marks);

const fruits = { Bananas: 300, Oranges: 200, Apples: 500 };
// get the entities
console.log(Object.entries(fruits));

// +++++++++++++++++++++++++++++ DISPLAYING JS OBJECTS +++++++++++++++++++++++++
// displaying js object return [object Object]
const teacher = {
  salary: 90000,
  subject: "programming",
};
let text = teacher;
console.log(text);
// but here it return the whole object
//
// ++++++++++++++++++++++++++++++ DIPPLAYING OBJECT PROPERTIES +++++++++++++++++++++++++++
// we can show object properties
let info =
  "teacher earn " + teacher.salary + " " + "and he taught " + teacher.subject;
console.log(info);

// +++++++++++++++++++++++++++   Object.values() ++++++++++++++++++++++++++++++++++
// create array from the properties values of the object
const getvalues = Object.values(teacher);
console.log(getvalues);
// can convert to string
let textform = getvalues.toString();
console.log(textform);
// got values separated by commas

// +++++++++++++++++++++++++++++++ OBJECT.entries() +++++++++++++++++++++++++++++
// make it easy to use object in loops
// it create array from object properties as key,value
for (let [key, value] of Object.entries(teacher)) {
  console.log(key + ":" + value);
}
// can be done as
let arryfromobj = Object.entries(teacher);
// Use for...in → directly on objects.
// Use for...of → on arrays/iterables (like Object.entries, Object.keys, Object.values).
for (let [info, ans] of arryfromobj) {
  console.log(info + ":" + ans);
}

//         ----------------------OBJECT CONSTRUCTOR---------------------
// to make a lot of objects of same type
// we use object constructor function
//It is considered good practice to name constructor functions with an upper-case first letter
// a value given to the property is Default values for all object created from that constructor
function Family(first, last, age, eyes) {
  this.frstName = first;
  this.lastName = last;
  this.age = age;
  this.eye = eyes;
  this.fullName = function () {
    return this.firstName + " " + this.lastName;
  };
  // in constructor function this has no value
  //  this point to  new object when new object created
}
//Family.language="English" this not work on constructor function

// Add a new Property to constructor function prototype
Family.prototype.nationality = "English";
// adding new method to constructor
Family.prototype.changeName = function (name) {
  this.lastName = name;
};

// now we can make many object using single object constructor
const myFather = new Family("Mukhtar", "Aalam", 57, "light brown");
// now except this.age we use myFather.age
const myMother = new Family("Nasreen", "Aalam", 55, "brown");
const mySister = new Family("Maham", "Aalam", 20, "brown");
const myBrother = new Family("Hammad", "Aalam", 18, "light brown");
myMother.changeName("Doe");

// ++++++++++++++++++++++++++++++++ JAVASCRIPT OBJECT.defineProperty() ++++++++++++++++++++++++++++
// object.defineProperty() is used to add new properties to my object
//changing the value of existing property
// changing the metadata
// Syntax
// Object.defineProperty(Object, property, descriptor(value to change , or new value addes))
const Professor = {
  frstName: "AHmad",
  lastName: "hamad",
  age: 23,
};
Object.defineProperty(Professor, "language", {
  value: "English",
  enumerable: false,
});
console.log(Professor);
console.log(Object.defineProperty(Professor, "age", { value: 27 }));
// PROPERTY Attributes
// property of object has its name
// the property also have their values
// value is one of the property attributes
// others are enumerable means(can't show when iterate)
//writable means can be changed
//writable : false     // Property value can not be changed
// enumerable : false   // Property can be not enumerated
// configurable : false
//
// ++++++++++++++++++++++++++++ OBJECT.getOwnPropertyNames ++++++++++++++++++++++++++
// this list all the properties of our object
// even those are not enumerables
// means that can't be iterated
console.log(Object.getOwnPropertyNames(Professor));
// while Object.keys get enumerables not those who can't iterate or not enumerable
console.log(Object.keys(Professor));

// ++++++++++++++++++++++++++ OBJECT GETTERS AND SETTERS +++++++++++++++++++++++++++===
// OBJECT getter setters, get the value, or change the value of variable
const player = {
  frstName: "Tlha",
  age: 18,
  lastName: "Junaid",
  // getter get the value of some variable,function
  get fullName() {
    return this.frstName + " " + this.lastName;
  },
  set fullName(value) {
    console.log((this.lastName = value));
  },
};
// can be easily accessed as object proeprty
// not have to use () for functions
console.log(player.fullName);
// we can access the setter to set the value of lastName
player.fullName = "Abid";
console.log(player.lastName);
// setter have set objects value

// ++++++++++++++++++++++ OBJECT PROTECTION METHODS ++++++++++++++++++++++++++++++
// there are methods that prevent to change objects
// Object.preventExtenions(object)
// this method avoid adding the properties in objects
const ob1 = {
  frstName: "aima",
  age: 21,
};
Object.preventExtensions(ob1);
// will not added to the ob1
// prevent more than just const keyword
ob1.hobby = "eating";
console.log(ob1);
// another method Object.isExtensible
// check if we can add the properties to our object
let ans = Object.isExtensible(ob1);
console.log(ans);
// return false as it is not extensible

// Object.seal()
// avoid adding and removing properties from object
const ob2 = {
  frstName: "aima",
  age: 21,
};
Object.seal(ob2);
// this will not work
delete ob2.age;
console.log(ob2);

// Object.issealed() return true if object is sealed and nothing could be added or removed from it
console.log(Object.isSealed(ob2));

// Object.freeze()
// No modification, addition or deletion of properties are allowed.
// this method make object readonly we can't change our objects
const ob3 = {
  frstName: "aima",
  age: 21,
};
Object.freeze(ob3);
// check if the object is frezee or not
console.log(Object.isFrozen(ob3));

// +++++++++++++++++++++ HOW TO MAKE OWN PROTOTYPE ++++++++++++++++++++++++++++
// we can define our own prototype
// if we want that one object can access methods and properties of other object this can be done
const junior = {
  salary: 3000,
};
// this player method is saved in prototype object of our junior
// using __proto__ we can use all properties and methods of player in junior
junior.__proto__ = player;
junior.age = 29;
console.log(junior);
// if we have same method in prototype and same in the object itself
// priority will be object method
