// FUNCTION IN JS
// JS functions are defined with function keyword
// we have
// Function Declaration
// Function Expression
// Arrow Function

// +++++++++++++++++ FUNCTION PARAMETERS +++++++++++++++++++++++++++++

// js function do not have any checking on JS paramters values(arguments)

// parameters are the names defined in function defination
// arguments are values assigned to the parameters when function is called

// function functionName(parameter1, parameter2, parameter3) {
//   // code to be executed
// }
//  JS functions do not specify the datatypes for functions parameters
// their is no checking for the function argumnets type , and no of argumnets received

// +++++++++++++++++++++++ DEFAULT PARAMETERS +++++++++++++++++++

//if functions are called with missing arguments( less than declared)
// values of those are set to undefined
// so it is better to assign default values to parameters
function multi(s, d) {
  if (d == undefined) {
    d = 0;
  }
  return s * d;
}
console.log(multi(6)); //value of d=0 make 6=0

// +++++++++++++++++++++++ DEFAULT VALUES TO PARAMETERS
function mult(f, g = 1) {
  return f * g;
}
console.log(mult(6));
// default will work if we dont pass argument to it

// +++++++++++++++++++++++++++++++ REST PARAMETER ++++++++++++++++++++++++++++++
// ... ALLOW functions to treat an indefinite no of arguments as array
function sum(...args) {
  let sum = 0;
  for (let arg of args) {
    sum = sum + arg;
  }
  return sum;
}
let u = sum(2, 3, 4, 5, 66, 7, 8, 9, 29, 100);
console.log(u);

// +++++++++++++++++++++++ PARAMETERS DESTRUCTURING ++++++++++++++++
// MOSTLY used ,especially in react
// WE can destructure directly the object properties to function\\
// creata an object
const myman = {
  name: "usama",
  age: 27,
};
// function details(obj) {
//   console.log(obj.name);
//   console.log(obj.age);
//   console.log(obj.no);
// }
// here we can invlove parameter destructuring in func
function details({ name, age }) {
  console.log(name);
  console.log(age);
  //  console.log(no); //undefined
}
details(myman);
// make it easy to use object in functions

// ++++++++++++++++++++++ CALLBACK FUNCTIONS +++++++++++++++++++++++++++++++
// taking function as input parameter and calling it
// function returning a function
// callback function means
// we are calling a function inside my functio
function fun2() {
  console.log("inside my func2 ");
}
function fun(callback) {
  //function fun(a) {
  console.log(callback); //console.log(a);
  callback(); //a(); //calling fun2
}
// calling a function
fun(fun2);
// now what happened is
// we assign whole fun2 in a
// a=function fun2() {
//   console.log("inside my func2 ");
// }
// and as we print the value of a
// whole function got printed
// so if we want to call function a act as fun2
// so calling a() as a function return the value of fun2

// CONVENTION:
// convention is to use paramter named callback
// means callback at value of a

// ANOTHER CALLBACK FUNCTION
function iamcallback(name) {
  console.log(name);
}

function iamfunc(callback) {
  console.log("hey i am calling a function");
  callback("tuba mukhtar"); // i have to pass value for name paramter
}
iamfunc(iamcallback);

// ++++++++++++++++++++++++++ FUNCTION RETURNING FUNCTION ++++++++++++++++++++++++
// function return a function
function hello() {
  // console.log("HEllo");
  function bye() {
    console.log("BYE BYE");
  }
  return bye; //bye is whole function
}
//hello(); //this print whole bye function
let an = hello();
// calling hello return whole function bye to varaible an
// now an is a function ,calling it call the function
an();

// can be just return the whole function like this
// function hello() {
// return function bye() {
// console.log("BYE BYE");
//  }
// }
// ++++++++++++++++++++++++++ ARGUMENT OBJECT +++++++++++++++++++++++++++++++
// ARGUMENT object is a special array like object that conatin all the arguments/values
// that are passed to function even we have not passed parameters in our function declaration
function findmax() {
  let max = -Infinity;
  // - infinity will be small than any real number
  //   so any real no compared will be bigger
  for (let i = 0; i < arguments.length; i++) {
    if (arguments[i] > max) {
      max = arguments[i];
    }
  }
  return max;
}
console.log(findmax(112, 2, 3, 66, 29, 298, 339, 7283));

// +++++++++++++++++++++++++++FUNCTION INVOCATION +++++++++++++++++++++++++++
// the function is not executed when js function is defined
// it is executed when it is invoked
// we use the term "invoke " as function can be called without being invoked

//  +++++++++++++++++++++++++++++++++++++++++this keyword in JS function
// remember this is just a keyword not a variable
// so we can't change its value
// this refer to the OBJECT
//refer to different object based on where yu used it
// 1 alone this refer to GLOBAL OBJECT
// 2 this in a function refer to GLOBAL OBJECT
// 3 this in function in  strict mode is undefined
// 4 In an object method, this refers to the object
// 5 this used in event refer to element that have to received/ handle the event
// 6 this refer to any object when call() , apply(), bind() methods called it

// ++++++++++++++++++++++++++++++++ GLOBAL OBJECT +++++++++++++++++++++++++++
// when the function do not have any owner object then  this refer to Global object
// Global object is browser window/window object
//so this in function without the owner obj is window object
function myf() {
  return this;
}
let x2 = myf();
console.log(x2);

// ++++++++++++++++++++++++++ INVOKING FUNCTION AS OBJECT METHOD() +++++++++++++++++++++++
//we can use function as object method
// this can be accessed using same syntax to access obj properties
const Person = {
  frstName: "Tuba",
  lastName: "Mukhtar",
  fullName: function () {
    return this.frstName + " " + this.lastName;
  },
};
// here this refer to the parent or owner object(Person)
// access the function
console.log(Person.fullName());

// +++++++++++++++++++++++++ CONSTRUCTOE INVOCATION ++++++++++++++++++++++++++

// IF function invocation is preceded with new keyword it is called constructor invocation
//it look like creating new function , but JS functions are object so
// we create a new  object

// creating a function known as constructor funct
//  The function is called a “constructor” because it’s used to construct new objects
function mPerson(frstName, lastName) {
  // this is {} empty object right object
  this.frstName = frstName; //add frstName to objec, so frstName=john now
  this.lastName = lastName; //this bind my lastName to become lastName of my new object
  return frstName + " " + lastName;
}
// now turn for the constructor function invocation
const myob = new mPerson("john", "Doe");
console.log(myob); //conatin my whole object
// myPerson {frstName: 'john', lastName: 'Doe'}
console.log(myob.frstName);
// return john

// A constructor invocation creates a new object.
// The new object inherits the properties and methods from its constructor.
// The this keyword in the constructor does not have a value.
// The value of this will be the new object created when the function is invoked

// +++++++++++++++++++++++++++ FUNCTION HOISTING ++++++++++++++++++++++++++
// hoisting means declarations move to top
// function hoisting is same as variables hoisting
// that's why functions are accessible before declaration
minus(12, 13);
function minus(b, n) {
  console.log(b - n);
}

// ++++++++++++++++++++++++++ SELF INVOKING FUNCTION ++++++++++++++++++++++++++++++++++
// function that run itself without being called
// these functions are in () and also ( ) at the end
// done only with function expression not declaration
(function () {
  let x = "hello i called myself";
  console.log(x);
})();

// +++++++++++++++++++++++++++++ FUNCTIONS AS OBJECTS+++++++++++++++++++++++++++++++
// typeof function return function
// but it is best defined as object as have both properties and methods
// argumnet.length() property return
// arguments received when  function get invoked

// ++++++++++++++++++ FUNCTION DECLARATION++++++++++++++++++++++++
// function functioName (parameters) {
//         code to execute
// }

// they are not execute automatically, wait to get invoked
// this is how to call function
// functioName(arguments);

function sumno(a, b) {
  return a + b;
}
// call the function
console.log(sumno(9, 0));
// does nothing as it is not printing anything
// so either console.log(sumno(9,0))
// or called function used as VALUES
let y = sumno(10, 18);
console.log(y);

// ++++++++++++++++++++++++++ FUNCTION EXPRESSION +++++++++++++++++++++++
// we can write it as expression and store its value in a variable
// let variablename= function(parameters){code to execute}
// but how i remember it is

// let functioName = function(){
// code to execute;
// }

let x = function (z, x) {
  return z * x;
};
// access it using the variable name
let a = x(10, 10);
console.log(a);

// AND accroding to me
let multiplyno = function (c, v) {
  return c * v;
};
let result = multiplyno(9, 9);
console.log(result);
// here multiplyno is a variable name and we access funtion using this name of variable
// we called it anonymous function bcz it is function without value

// +++++++++++++++++++++++++++++ FUNCTION CONSTRUCTOR +++++++++++++++++++++++++++
// Using new function(){}
// we make function using function keyword
// but can be done using function constructor
// new keyword
// but we not mostly used new keyword here
const myfunction = new Function("a", "b", "return a * b");
let c = myfunction(2, 3);
console.log(c);

const myFunction = new Function("a", "b", "return a * b");

let v = myFunction(4, 3);
console.log(v);

// ++++++++++++++++++++++++++++++++ ARROW FUNCTIONS ++++++++++++++++++++++++++
// arrow functions are smaller version of the function expression
// like
//  we have function expression as
// let x= function(){
// }
// arrow will be like remove the function keyword
// let x= ()=>{
// }
let functname = () => {
  console.log("hello");
};
functname();
// if function is single lined up to
// let functname = () => {
//   return "hello";
// };
// can be write as
// single line function
let funcname = () => "hello";
let r = funcname();
console.log(r);
// or
let funname = (m, a) => {
  return m * a;
};
//  calling
let results = funname(9, 8);
console.log(results);

// ===============================function with parameter
const mfun = (val) => {
  return "Hello " + val;
};
let p = mfun(4);
console.log(p);

// ++++++++++++++++++ +++++++++++   FUNCTION CALL() +++++++++++++++++++++++++++++++

// USING call() , we can create or define methods can can be used on different objects
// what we do is
// create an object with method , to call on different objects
const Person1 = {
  // make a method
  fullName: function () {
    return this.frstName + " " + this.lastName;
  },
};
// create more objects to use that method
const Person2 = {
  frstName: "john ",
  lastName: "Doe",
};

const Person3 = {
  frstName: "Alex ",
  lastName: "Jacob",
};
// now using call() these objects can access method from the other object
// Object from we call.method name to call. call keyword(on which obj we call)
let calling = Person1.fullName.call(Person3);
console.log(calling);
// another one
// create an object contining that method that we will use on others

// ++++++++++++++++++++++ CALL METHOD WITH ARGUMENST ++++++++++++++++++++++++++++

const Student = {
  // create method
  fulldata: function (city, hobby) {
    console.log(
      `Name is ${this.name} and marks are ${this.marks} and city is ${city} and i like ${hobby}`
    ); //using this keyword is important for binding this obj properties to object we call it on
  },
};
// create more objects where we use these methods
const Student1 = {
  name: "John",
  marks: 200,
};
const Student2 = {
  name: "Josaph",
  marks: 190,
};
const Student3 = {
  name: "Alex",
  marks: 246,
};

Student.fulldata.call(Student1, "multan", "gaming");
Student.fulldata.call(Student2, "multan", "coding");
Student.fulldata.call(Student3, "multan", "singing");

// ++++++++++++++++++++++++++ FUNCTION APPLY() +++++++++++++++++++++++++
// APPLY method is same as function call method but
// Difference:   in function call method , we take arguments separatly
// here we get the arguments in an array[]
const Teachers = {
  fulldata: function (city) {
    return this.name + " " + this.id + " " + city;
  },
};

const Teacher1 = {
  name: "Ahmad",
  id: 123,
};

// apply method
let getinfo = Teachers.fulldata.apply(Teacher1, ["Lahore"]);
console.log(getinfo);

// another
const Collegue = {
  info: function (city) {
    console.log(
      `My name is ${this.name} and i am hired as a ${this.position} and i belong to ${city}`
    );
  },
};
const Collegue1 = {
  name: "Arslan",
  position: "QA Manager",
};
const Collegue2 = {
  name: "Hamza",
  position: "Frontend Developer",
};
Collegue.info.apply(Collegue1, ["Lahore"]);
Collegue.info.apply(Collegue2, ["Multan"]);

// Max methods on arrays
//can find larget no using Math.max( values) methods
console.log(Math.max(99, 19, 299));
console.log(Math.max(945, 129, 299, 113344));
Math.max.apply("", [1, 7, 9, 44]);
//frst argument can be 0, null, Math

// ++++++++++++++++++++++++++ FUNCTION BIND +++++++++++++++++++++++++++++++++++
// with bind method an object can borrow a method from another object
// frst object
const person2 = {
  frstName: "John",
  lastName: "doe",
  fullname: function () {
    return this.frstName + " " + this.lastName;
  },
};
// MEMBER borrow method from person object
const member = {
  frstName: "ALEX",
  lastName: "JAZZ",
};
let gotfullname = person2.fullname.bind(member);
console.log(gotfullname());
//
// console.log(person2.fullname.bind(member));   this is wrong

// +++++++++++++++++++++++++ CLOSURES IN JS ++++++++++++++++++++++++++
// In js closure is a concept that if a function is returned from the other function then
// when it return it take all arguments from the parent function to use it later
function myfunction1(power) {
  console.log(`power is ${power}`);
  return function (no) {
    console.log(`number is ${no}`);
    console.log(no ** power);
  };
}
const square = myfunction1(3);
square(9);

//bcz of the second function return
function myfunction2(p) {
  console.log(`power is ${p}`);
  return function (n) {
    console.log(`number is ${n}`);
    console.log(n ** p);
  };
}
const cube = myfunction1(3);
const answer = cube(9);
console.log(answer);

// ek funtion jo ek bar hi call hoga dosri baar call hony pr ye msg dega ky ma phly hi call hochuka hn
function afunc() {
  let counter = 0;
  return function () {
    if (counter < 1) {
      console.log("Hi i AM A FUNCTION");
      counter++;
    } else {
      console.log("sorry ma phly call hochuka hn");
    }
  };
}
const dontcallagain = afunc();
dontcallagain();
// said Hi i AM A FUNCTION
dontcallagain();
// sorry ma phly call hochuka hn
dontcallagain();
dontcallagain();
dontcallagain();
