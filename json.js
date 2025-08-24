// _____________________________JSON IN JS__________________________________________________________
// JSON is format used for store and transporting the data
// used when data is sent from the server to webpage
// ------------------------DEFINATION
// JSON is Javascript Object Notation
// it is lightweight language interchange formatt
// it is language independant
// easy to understand

// syntax of JSON is derived from Javasript Object notation
// but JSON format is text only
// code for reading and generating it can be done in any language

// Syntax
// define an emplyee object, an array of 3 emplyee record
// {
//   employee = [
//     { employee_name: "Hassan", id: "bsf2232" },
//     { employee_name: "ali", id: "bsf2292" },
//     { employee_name: "Hammad", id: "bsf22390" },
//   ];
// }
// due to its indenticality with JS object
// it is easy to convert JSON data to Javascript object by JS

//data is written as key, value pairs separated by comma inside {} braces
// for array we use [ ] brackets
// JSON DATA IS written as named :value pairs
// like JS object
// ---------------------------DIFFERENCE
//  JSON name/key is written in " " quotes while JS object keys are not
// "firstname": "Tuba"

// ---------------------------------JSON OBJECTS

// JSON objects are written inside curly braces
// just like objects in JS

// {"firstName":"John", "lastName":"Doe"}

// ---------------------------------JSON ARRAY
// arrays of json are similar to typicall JS array
//their arrays can also have the objects
// "employees":[
//   {"firstName":"John", "lastName":"Doe"},
//   {"firstName":"Anna", "lastName":"Smith"},
//   {"firstName":"Peter", "lastName":"Jones"}
// ]

// _________________________________JSON TEXT TO JS OBJECTS________________________________
// create simple object
const Person = {
  name: "Tuba",
  age: 23,
  class: "BSCS",
};
// now we can convert it tO JSON STRING using JSON.Stringify (Take object as argument)
const newObj = JSON.stringify(Person);
console.log(newObj);

// converted to JSON string

// _____________________________________JSON TEXT TO JS OBJECT_________________________________
// parse(take json string as argument) method is used for it
const myObj = JSON.parse(newObj);
// as newObj is JSON string
console.log(myObj);

// ______________________________________DIFFERENCE
//difference is that JSON "key" is written in ""
// JS object key is written without ""

// ___________________________________JSON TEXT MAKING______________________________
let text = `{
         "employee":  [ 
            {"em_name" : "priya", "id" : 22},
            {"em_name" : "alex", "id" : 34},
            {"em_name" : "john", "id" : 29},
            {"em_name": "doe" , "id" : 60}
]
            }`;

// convert to JS object
const mObj = JSON.parse(text);
console.log(mObj);
console.log(mObj.employee[3].em_name);
