// An array is an object type designed to store the data collections
// it is reference type ,reference type is object in Js, ordered collection of elements

// ----------------------------------------PRIMITIVE VS REFERENCE TYPE
// primitive type
// values are stored in stack
let num1 = 6;
let num2 = num1;
console.log("value of num1 is:", num1);
console.log("value of num2 is:", num2);
num1++;
console.log("value of num1 is:", num1);
console.log("value of num2 is:", num2);
// now see we create a num1 give it a value,
// create another var num2 give it value of num1
// both have different memory location
// print them
// then increment the value of num1
// again print
// in primitive type the two variables are pointing to different memory locations they are different
// so,
// change in one don't change the other variable

// Reference Type
let Array1 = [1, 2, 3];
let Array2 = Array1;
// we are giving the address of Array1 to Array2
console.log("value of Array1 is:", Array1);
console.log("value of Arrat2 is:", Array2);
Array1.push(5);
console.log("value of Array1 is:", Array1);
console.log("value of Arrat2 is:", Array2);
// in this Array1 is stored in heap and its pointer(its address) is stored in Stack
// Array2 got a another pointer in stack refer to same address same as the Array1
// so both are referring to same memory addresss
// reference type is such that Array1 changes also change the Array2
// this is reference type
// both Array1 , Array2 refernce to the same memory location

const cars = ["BMW", "City", "Mercedes"];
console.log(cars);
// Array have:
// An array is a list of values known as Element.
// Array elements are Ordered based on their index. mean 0,1,2
// Array have dynamic size shrink or increased based on elements added or removed.
// Array frst element have index 90,and so on...
// Array can store different data types.
const all = [1, 2, 3, "all types", null, undefined];
console.log(all);
// Array can hold many values under single name,  can reference by index number.

// ----------------------------Creating an Array------------------------------------
// easiest way to create array is by using Array literal
// Syntax:
// const array_name=["Item1", "Item2"..]
// another way
const car = [];
car[0] = "Volvo";
car[1] = "BMW";
// another way using new keyword, but their is no need to do this , it can be done by array literals
const ca = new Array("car", "Volvo");

// --------------------------   Accessing Array Elements  --------------------------
// we can access array element by using index number
const shoes = ["heels", "Slippers", "fancy"];
console.log(shoes[0]);

// --------------------------   Changing Array Elements   ------------------------------
// this change the value of array shoes at index 1
shoes[1] = "moccans";
console.log(shoes);

// ------------------------------Converting the Array the String-------------------------
const A1 = ["Fruit", "Shoes", "Pappy"];
const S = A1.toString();
console.log(S);

//  -------------------------------Accessing the Array------------------------------------
// full array can be accessed by referring the array name

const Access = ["A", "B", "C"];
//document.getElementById("demo").innerHTML = Access;

// -------------------------------Arrays are Objects
// arrays are special type of objects , The typeOf operator of javascript return the type of array as "object"
// but arrays are best described as arrays
// array use "numbers" to access its elements
const B = ["bili", "bhalu", "baby"];
console.log(B[1]);
// this return bhalu from array as on index 1
// while Object use the propertyname to access its element
// objectname.property_name

// -------------------------------Array as Objects--------------------------
// JS variables can be objects, array are special kind of objects
//Array  can store Array, Objects and function in it
const myArray = [];
// just an example don't have functions
// myArray[0] = myFunction;
// myArray[1] = mycars;
// myArray[2] = Date.now;

// ---------------------Array properties and methods----------------------------
// like
console.log(B.length); //length property of array
console.log(B.sort()); //sort the array

// -----------------------Length Property of Array--------------------------------------
// return the number of elements in array
const hmad = ["ugly", "not good", "pagal"];
console.log(hmad.length);
// can be used to set the length of array
const hmad1 = ["ugly", "not good", "pagal"];
hmad1.length = 2;
console.log(hmad1);
//  --------------------------Accessing the frst Array element------------------------------

const hmza = ["ugly", "not good", "pagal"];
console.log(hmad[0]);

//  ------------------------------Accessing the last elements----------------------------------
const maham = ["churi", "not good", "pagal"];
console.log(maham[maham.length - 1]);

// -------------------------------Adding new Elements-------------------------------------------
// by using the push() method we can add new elements in array
const add = ["plus", "add", "sum"];
add.push("subtract");
// also add element by index no, as array is mutable , can be changed in orignal array
add[4] = "Multiply";
// can't use the highest index to add element
// add[6]="jcdj";
console.log(add);

// ---------------------------------Associative Arrays-----------------------------------------

// Many programming languages support arrays with named indexes were called associative arrays
// but JS only support array with number indexes
// like undex of 0,1,2,3,4,5,6

//  --------------------------------Difference between Array and Objects------------------------

//  in JS , Arrays are the numbered indexes
// in JS , Object are the named indexes
// if you declared an array with named indexes then JS reDefine it to Object
// and thus produce unexpected results

// ----------------------------------------When to use ARRAY /OBJECTS----------------------------

//    use Array when you want element name to be number
//   use Objects when want the elements name to be string or text

// ----------------------------------------JS ARRAY CONSTRUCTOR----------------------------------
//  we can create array with using new Array() built-in constructor
// but can safely used the [] to create arrays Array literals
// both work the same
const c = new Array(2, 5, 7);
// w3schools says that the new keyword sometimes cause unexpected results
const l = [2, 5, 7];

// -----------------------------------------COMMON ERROR------------------------------------------
// also creating 1 element in both is not the same
// const c = new Array(40);   //creating array with 40 undefined elements
// const l = [40];             //creating array with one element

//--------------------------------------------HOW TO RECOGNIZE AN ARRAY -----------------------------
// AS JS return object as we use typeof operator
// to recognize an array we have
//         Solution 1
// Array.isArray() method
// SYNTAX          console.log( Array.isArray(name of array))
// return true if it is array
//          Solution 2
// instanceof operator return true
// if the object is created by given constructor
//  SYNTAX         (array_name instanceof Array)

// --------------------------------NESTED ARRAY AND OBJECT
// array could hold multiple objects
myObject = {
  name: "john",
  age: 30,
  cars: [
    { name: "BMW", model: ["320", "X3", "XS"] },
    { name: "Ford", model: ["Fiesta", "Mustang"] },
    { name: "Fiat", model: ["50", "Panda"] },
  ],
};

// -----------------------------CLONE ARRAY--------------------------------------
// clone means making the copy of array
let array1 = ["item1", "item2"];
// 1st method
//    let array2=["item1","item2"];

// 2nd method
//     let array2 = array1.slice(0);
// // slice array 1 form 0 to end

// 3rd method
// let array2 = [].concat(array1);
// this concatenate the array1 in empty array and assign it to array2

// 4rth and most used
// -----------------SPREAD OPERATOR
let array2 = [...array1];
array1.push("item3");
console.log(array1 === array2);
// check if both are same
console.log(array1);
console.log(array2);
// THIS IS HOW WE CLONE ARRAYS

let a1 = ["hmad", "maham"];
// 1st method
// let a2 = a1.slice(0).concat(["Tuba"]);
// 2nd method
// let a2 = [].concat(a1,["Tuba"]);
let a2 = [...a1, "hmza", "tuba"];
console.log(a1);
console.log(a2);

// -----------------------------Looping the Array Element----------------------------------------
// we can loop array by using for loop
// for loop
const mycars = ["BWM", "Mercedes", "City"];
let L = mycars.length;

for (let i = 0; i < L; i++) {
  // should use i<L don't use i<=L
  //  or use i<=mycars.length-1 , bcz mycar.length=3 but no element is at that place so always use length-1
  console.log(mycars[i].toLowerCase());
  // if wanted to store it in some other array then
  // initialize above let fruit2
  // inside loop write fruit2.push(mycars[i].toLowerCase());
  // this push all elements in lowercase
}

// --------------------------------FOR OF LOOP IN ARRAY----------------------
// mostly used
const c1 = [22, 42, 56, 77];
for (let j of c1) {
  console.log(j);
  // run to the length automatically
  // print the values present at indexes automatically
}

// --------------------------------FOR In LOOP IN ARRAY----------------------
const k1 = ["hello", "hi", "hwe"];
for (let k in k1) {
  console.log(k);
  // run to the length automatically
  // print indexes automatically, not the values, so we have to do console.log(k1[k])
}

// -----------------------------Looping through FOREACH----------------------------------------

// const myshoe = ["XLS", "Heels", "Stylo"];

// let F = myshoe.forEach();
// console.log(F);

// ----------------------Using CONST FOR ARRAY
// we can create array using const
const ab = ["t1", "t2"];
// const ab = ["y2", "y3"]; it is wrong as we can't  reasssign the const variables
ab.push("t3");
// we can use array method even with const as it just change the properties not reassign the
console.log(ab);

// --------------------------WHAT TO USE
// 90% of developers use const so it avoid developers to reassign the array without reminding the array before it

// -----------------------------ARRAY DESTRUCTURING------------------------
const marray = ["item1", "item2"];
// create 2 variables and store item1 in frst and item2 in second
let [v1, v2] = marray;
// this assign item1 to v1, item2 to v2
// known as array destructuring
// if array just have only one item then this will be given to frst variable and rest become undefined
// if have 3 items , 2 assign to the 2 variable others are jsut left
console.log(v1);
console.log(v2);

// ------------------------------ARRAY METHODS------------------------------------------------
// 1---length property of array

// retunr the length (size) of array
const arr1 = ["fruits", "sleeping", "eating", "studying"];
console.log(arr1.length);
// can also used to set the length of array
arr1.length = 3;
console.log(arr1);
// can use to append new element in array
arr1[arr1.length] = "Books";
console.log(arr1);

// 2---ToString

// return the elements of array as string separated by comma
const arr2 = ["banana", "apple", "orange"];
let str = arr2.toString();
console.log(str);

// 3---Javascript ARRAY at()

// get return  the element at some index
const arr3 = ["study", "job", "salary"];
let wan = arr3.at(2);
console.log(wan);
// can be done by arr3[index here]

// 4--- Javascript JOIN()

// join all array elements as string
//same as toString()
// in addition we can specify the separator between elements by ourself
const arr4 = ["Ballons", "icecreams", "playing"];
let joinall = arr4.join(" & ");
// & is a separater between string elements
console.log(joinall);

//  5--- ARRAY pop()

//  :remove element from last also return that removed element that we can see ,or use in another variable
const fruit = ["apple", "grapes", "mango"];
console.log(fruit.pop());
//print the element removed from fruits
// or return element be removed
// let poppedFruits=fruits.pop();
console.log(fruit);

//change the orignal array
//removing and adding at the last

// 6-- ARRAY push() :

//  add elements at end
const fruits = ["apple", "grapes", "mango"];
fruits.push("banana");
console.log(fruits);
// push method also return the new array length after push , we can store it in a variable

// 7--- ARRAY SHIFT()

// shift remove element from frst also return us that removed one
let removedFruit = fruits.shift();
console.log(fruits);
console.log(removedFruit);

// 8--- ARRAY UNSHIFT

// unshift:  add element at frst
fruits.unshift("dates");
fruits.unshift("oranges");
console.log(fruits);
// also return new array length

// ------------------speed about push/pop, shift/ unshift---------------------------------
// fast one are push/pop than shift/unshift
// bcz push /pop remove element from last and don't have to iterate the whole array
// but shift / unshift have to iterate array to remove or place item at frst place

// 9--- ARRAY CONCAT()

// do not change orignal array
// Concatenate two or more array and create new array
const arr5 = ["i ", "will", "get"];
const arr6 = ["merge", "with", "another one"];
const newArr = arr5.concat(arr6);
console.log(newArr);
// we can also just concat an array and string word
// const newArr = arr5.concat("not");
// const arr1 = ["Cecilie", "Lone"];
// const arr2 = ["Emil", "Tobias", "Linus"];
// const arr3 = ["Robin", "Morgan"];
// const myChildren = arr1.concat(arr2, arr3);
//can also concat the string
// like arr2=arr1.concat("hello")

// 10--- ARRAY COPYWITHIN()

// it get copy array elements in some other index in same array
// take two values (index where we have to copy, index from which we copy all until the index where we have to copy reached )
const arr7 = ["kiwi", "grpaes", "watermelon", "pomigranat", "banana"];
let arr8 = arr7.copyWithin(2, 0);
// this means we have to copy to position 2, and we start from 0 index until 2 index (0,1) ,
// as we copy 2 values so we put them at index 2,3 and 4rth remain same
console.log(arr8);
// also we can give three values
//  index where to copy, where to start copying, where to end copying
// otherwise it automatically end before the frst values
// like this copywithin(2, 0, 2);

// just overwirte existing values,
// don't add value or add length of array

// 11------- FLATTENINH THE ARRAY

// changing the dimensionality of array
// from multidimensional(array inside array) to single dimension
// it show all elements as belong to single dimensional array
const arr9 = ["boy", "girls", ["parents", "childs"], [1, 2, 3]];
// show nested array as a single array
console.log(arr9.flat());

// 12------------FLATMAP()
// frst map all elements of array and then create new array by flattening array elements
const arr10 = [1, 2, 3, 4, 5, 6, 7];
const newa = arr10.flatMap((x) => [x, x * 10]);
console.log(newa);

// 13-----SLICE()

// it cut out elements from array
// take 1 or 2 values
// for 2 values (frst is start slicing , end of slicing)
// for 1 (start slicing till end)
const arr11 = ["it ", "will", "slice", "5", "word"];
// frst element is added but stop before end index
console.log(arr11.slice(2, 4));
// console.log(arr11.slice(2));
// slice from 2 index till end of array

// 14-------SPLICE()

// add elements to array such that
// take two 3 values
// (frst where to place elements, no of elements to remove, element to added)
const arr12 = ["Mukhtar", "Nasreen", "Maham", "Hmad"];
// console.log(arr12.splice(2, 0, "Hmza", "Tuba"));
// dont do this this will return deleted items ki array  but for our it give emoty array
// correct method
arr12.splice(2, 0, "Hmza", "Tuba");
console.log(arr12);
// return the deleted items array

// 15------------SPLICE to remove elements
// ANOther one
// clever setting can do it

const arr13 = ["Mukhtar", "Nasreen", "Hmza", "Tuba", "Maham", "Hmad"];
console.log("Orignal array", arr13);
let removedarray = arr13.splice(0, 1);
// 0 is where element should be placed
// 1 is one element to be removed from index 0
// rest elements are omitted so one is added at frst ,
// but element get removed easily at 0 index
console.log("Removed items:", removedarray);
console.log("array after splice", arr13);

// 16--------------ToSpliced()

// this method is same as splice but create a new array after appling splicing
//dont change orignal one
const months = ["Jan", "Feb", "Mar", "Apr"];
const spliced = months.toSpliced(0, 1);
// here it don't give remved element but a new array
console.log(spliced);

//     ++++++++++++++++++++++++++++++++++++++++++ ARRAY SEARCH +++++++++++++++++++++++++++++++++++++++++++++++++
// the search methods search array for elements and return them

//  1--------IndexOf (Element to search for)

const arr14 = ["food", "sleep", "tuba", "pray"];
console.log(arr14.indexOf("tuba"));
// can have 2 values
// (value to search the index for, start point)
// if negative values are given in second place will start from end
// Array.indexOf() returns -1 if the item is not found
// If the item is present more than once, it returns the position of the first occurrence
// if (value to search the index for, -1)
// in this case serach start from 4-1=3
// start from the index 3 and search forward
// it don't find the element so return -1

// 2----------------------LASTINDEXOF()

// array.lastIndexOf(item, start)
// item	Required. The item to search for
// start	Optional. Where to start the search. Negative values will start at the given position counting from the end, and search to the beginning
// give last occurrence of an element
const arr15 = ["food", "Tuba", "sleep", "tuba", "pray"];
console.log(arr15.lastIndexOf("tuba"));

// 3----------------INCLUDES()

// help us to find out if an element is in array or not
// include check for NaN, unlike indexof()
const arr16 = ["mango", "apple", "orange", "grapes"];
console.log(arr16.includes("kiwi"));

// 4------------------FIND()

// return frst element that matches the condition
// if no one match return undefined
const arr17 = ["mango", "apple", "orange", "grapes"];
console.log(arr17.find((n) => n.startsWith("g")));
// can find the object
const arr18 = [
  { id: 1, name: "maham" },
  { id: 2, name: "hmad" },
  { id: 3, name: "Hmza" },
];
console.log(arr18.find((i) => i.id === 2));
// can use the function
// const numbers = [4, 9, 16, 25, 29];
// let first = numbers.find(myFunction);

// function myFunction(value, index, array) {
//   return value > 18;
// }

// 5---------------------FINDINDEX()

// find same as find method but give the index of frst element match the condition
const arr19 = [1, 4, 6, 22, 55, 99, 34];
let getting = arr19.findIndex((n) => n > 18);
console.log(getting);
//can use function
const numbers = [4, 9, 16, 25, 29];
let first = numbers.findIndex(myFunction);

function myFunction(value, index, array) {
  return value > 18;
}

// 6---------------------FINDLAST()
//  start from end and return the frst element from end satisfying the condition
const arr20 = [1, 4, 6, 22, 55, 99, 34, 2, 3, 1];
let getti = arr19.findLast((n) => n > 18);
console.log(getti);

// 5---------------------FINDLASTINDEX()
// find same as findlast method but give the index of frst element match the condition
// from end
const arr21 = [1, 4, 6, 22, 55, 99, 34, 2, 3];
let get = arr21.findLastIndex((n) => n > 18);
console.log(get);

// ++++++++++++++++++++++++++++++++++++++ ARRAY SORT ++++++++++++++++++++++++++++++++++++++++++++++++
// 1-----------SORT()
// this method sort array alphabeticalyy
const arr22 = ["mango", "apple", "orange", "grapes"];
console.log(arr22.sort());

// 2---------------------TOSORTED()
// same as method sort but there is  difference
// toSorted method give a new array orignal remained unchanged
// while sort() method change the orignal array
const arr25 = ["mango", "apple", "orange", "grapes"];
let anew = arr22.toSorted();
console.log(anew);

// 3----------REVERSE()
// reverse the elements of array
const arr23 = [1, 3, 3, 2, 4, 5, 6, 7, 8, 9, 9];
console.log(arr23.reverse());

// 4---------------------TOREVERSED()
// same as method reverse but there is  difference
// toreversed method give a new array orignal remained unchanged
// while reverse() method change the orignal array
const arr26 = ["mango", "apple", "orange", "grapes"];
let aanew = arr26.toReversed();
console.log(aanew);

// 5----------------ARRANGE IN DECENDING ORDER
//can use both sort and reverse method to sort array in decending order
const arr24 = ["jenny", "hmad", "aryan", "buta"];
console.log(arr24.sort());
// sort the whole array
// don't work correctly with numbers
// work with strings and sort alohabetically
// now use reverse method to decending order
console.log(arr24.reverse());

// 6------------Numeric Sort
// By default, the sort() function sorts values as strings.
// This works well for strings ("Apple" comes before "Banana").
// If numbers are sorted as strings, "25" is bigger than "100", because "2" is bigger than "1".
// Because of this, the sort() method will produce incorrect result when sorting numbers.
// You can fix this by providing a compare function:
const arr27 = [80, 100, 1, 4, 45, 89, 5];
arr27.sort(function (a, b) {
  return a - b;
  // for decending just change a-b to b-a
});
console.log(arr27);

// compare function
// function(a, b){return a - b}
// the values are swap based on the result of a-b
// if - then don't swap
// if + then swap
// If the result is 0, no changes are done with the sort order of the two values.

// JS DONT USE IT
// it is just to clear concept
// Bubble Sort pattern (for understanding only)
// Bubble Sort compares adjacent elements and swaps them if they are in the wrong order.

// It repeats this until the array is fully sorted.
//  First Pass:
// Compare adjacent elements:
// Compare 40 and 100 → OK
// Compare 100 and 1 → Swap → [40, 1, 100, 5, 25, 10]
// Compare 100 and 5 → Swap → [40, 1, 5, 100, 25, 10]
// Compare 100 and 25 → Swap → [40, 1, 5, 25, 100, 10]
// Compare 100 and 10 → Swap → [40, 1, 5, 25, 10, 100]
//  Largest element (100) "bubbled" to the end.
//  Second Pass:
// Compare 40 and 1 → Swap → [1, 40, 5, 25, 10, 100]
// Compare 40 and 5 → Swap → [1, 5, 40, 25, 10, 100]
// Compare 40 and 25 → Swap → [1, 5, 25, 40, 10, 100]
// Compare 40 and 10 → Swap → [1, 5, 25, 10, 40, 100]
// Compare 40 and 100 → OK
//  Second-largest element (40) is now in correct position.
//  Third Pass:
// Compare 1 and 5 → OK
// Compare 5 and 25 → OK
// Compare 25 and 10 → Swap → [1, 5, 10, 25, 40, 100]
//  Now, 25 is placed right.
//  Fourth Pass:
// Compare 1 and 5 → OK
// Compare 5 and 10 → OK
// Compare 10 and 25 → OK
//Sorted!

//  Final Array:
// js
// Copy
// Edit
// [1, 5, 10, 25, 40, 100]
//  Summary of the pattern (if it were Bubble Sort):
// Goes left to right, comparing adjacent pairs

// Swaps if needed
// Repeats multiple passes
// Each pass pushes the next largest element to its correct position at the end

// 7-------SORT ARRAY IN RANDOM ORDER
// this method is not correct to use
//and sort array in random order
// as Math.random even not take element from our array
// it take random math value between -0.5 and 0.5(0,1)
const arr28 = [2, 4, 89, 71, 100];
let arr29 = arr28.sort(function () {
  return 0.5 - Math.random();
});
console.log(arr29);
// Because it's random and inconsistent, the internal algorithm may:
// Skip some swaps
// Do nothing at all (if random numbers cancel each other out)
// Produce a result very similar or identical to the original

// BEST WAY FOR RANDOM SORT IS
// 8--------------------FISHER YATES METHOD
// it really randomly sort elements
// take random elements from our array and swap the two
const arr30 = [1, 29, 38, 45, 10, 3, 4, 6];

for (let i = arr30.length - 1; i > 0; i--) {
  // i start from end, stop when i=1, move backward
  let j = Math.floor(Math.random() * (i + 1));
  // take some random index from array
  // swaping
  let k = arr30[i];
  arr30[i] = arr30[j];
  arr30[j] = k;
}
console.log(arr30);

// -------------------------------Find the Lowest (or Highest) Array Value-------------------------
// 1---------with sort
// after sort we can find the highest and lowest point
const arr31 = [2, 12, 90, 88, 17];
arr31.sort(function (a, b) {
  return a - b;
});
// now the value at index 0 is smallest values(min)
// now the value at last index  is largest values(max)
console.log(arr31);

// for decending
const arr32 = [2, 12, 90, 88, 17];
arr32.sort(function (a, b) {
  return b - a;
});
// now the value at index 0 is  largest values(min)
// now the value at last index  is smallest values(max)
console.log(arr32);

// BUt both are inefficient method

//   2----BY MATH.MIN method
const arr33 = [2, 4, 5, 13, 1, 55, 65];
console.log(Math.min(...arr33));
// why use spread operator
// bcz it dont accept array directly just value
// like Math.min(2,4,5,13,1,55,65);

// this show result on console for showing on webpage
const points = [40, 100, 1, 5, 25, 10];
// Uncomment the following line if running in a browser environment with an element having id="demo"
// document.getElementById("demo").innerHTML = myArrayMin(points);

function myArrayMin(arr) {
  return Math.min.apply(null, arr);
}
console.log(myArrayMin(points));
// another way to show on webpage
/* <script>
  const points = [40, 100, 1, 5, 25, 10];
  const minValue = Math.min(...points); // spread the array to individual numbers
  document.getElementById("demo").innerHTML = "Minimum value is: " + minValue;
</script> */

// 2----BY MATH.MAX method
const arr34 = [2, 4, 5, 13, 1, 55, 65];
console.log(Math.max(...arr34));
// why use spread operator
// bcz it dont accept array directly just value
// like Math.min(2,4,5,13,1,55,65);

// this show result on console for showing on webpage
const point = [40, 100, 1, 5, 25, 10];
// Uncomment the following line if running in a browser environment with an element having id="demo"
// document.getElementById("demo").innerHTML = myArrayMin(points);

function myArrayMin(arr) {
  return Math.max.apply(null, arr);
}
console.log(myArrayMin(point));

// 3-------HOME Made ARRAY Sort
// home made function
const arr35 = [22, 10, 19, 78, 43];

function sarry(arr) {
  let len = arr.length;
  let min = Infinity;
  while (len--) {
    if (arr[len] < min) {
      min = arr[len];
    }
  }
  return min;
}
console.log(sarry(arr35));

// home made function
// FOR ARRAY MAX value

const arr36 = [22, 10, 19, 78, 43];

function sarry(arr) {
  let len = arr.length;
  let min = -Infinity;
  while (len--) {
    if (arr[len] < min) {
      min = arr[len];
    }
  }
  return min;
}
console.log(sarry(arr36));
//  --------------------------SORTING ARRAY OBJECT
const arr37 = [
  { type: "Volvo", year: 2016 },
  { type: "Saab", year: 2001 },
  { type: "BMW", year: 2010 },
];
arr37.sort(function (a, b) {
  return a.year - b.year;
});
console.log(arr37);

// ------------------------------------ARRAY ITERATIONS--------------------------------
//    1--------    forEach()
// forEach() does not return anything
// forEach is used to call a function for each element of array
//  so function is most important thing
//  we can't skip function otherwise error generated
//  its not like regular loops
const arr38 = [1, 24, 67, 8, 5, 3, 2];
arr38.forEach(function (num) {
  console.log(num);
});

// more
const arr39 = ["1,5,2,4,2,1,4,6,8"];
arr39.forEach(function (num) {
  if (num >= 3) return;
  console.log(num);
});

// const numbers = [45, 4, 9, 16, 25];
// let txt = "";
// numbers.forEach(myFunction);

// function myFunction(value, index, array) {
//   txt += value + "<br>";
// }

// function take 3 values
// values=> current values
// index => index value
//  array=> array itself
//  mostly take 2 values, value and index

//   2----------ARRAY MAP()
// map method return a new array and do not change the orignal array
// it perform function on each array element
//  don't execute function for empty array elements or array elements without values
// const arr = [1, , 3]; // Notice the empty slot at index 1
// map() skipped index 1 because there's no value there
//  it also can work on (values, index , array)
// must return callback function inside it otherwise result wll be undefined
// parameters that can be passed in function are currentValue, index, array)
const originalArray = [10, 20, 30];

const newArray = originalArray.map((currentValue, index, array) => {
  console.log("Value:", currentValue); // 10, 20, 30
  console.log("Index:", index); // 0, 1, 2
  console.log("Whole Array:", array); // [10, 20, 30] every time
  return currentValue * 2;
});

console.log(newArray); // [20, 40, 60]

const arr40 = [22, 12, 46, 89, 14];
const newOne = arr40.map(function (value) {
  return value * 2;
});
console.log(newOne);

// 3---------------flatMap()
// flat map method is a combination of
// flattening that make multidimensional array to single
// map all elements : apply function on each element of array

//  WHY we need it
// sometime when we use map method it may return nested array ,array in array

const words = ["hello", "world"];
const letters = words.map((word) => word.split(""));
console.log(letters);
// map return two arrays ,to avoid it we use
// Array(5) ['h', 'e', 'l', 'l', 'o']
// Array(5) ['w', 'o', 'r', 'l', 'd']

// const words = ["hello", "world"];
// const letters = words.flatMap((word) => word.split(""));
// console.log(letters);

//  this return single dimensional array
// ["h", "e", "l", "l", "o", "w", "o", "r", "l", "d"]

// Limitation
// flatMap() only flattens one level:

// javascript
// Copy
// Edit
// [[[1]], [[2]]].flatMap(x => x); // [[1], [2]]
// If you want deeper flattening, use .map() + .flat(depth) manually.

//  4------- FILTER() method of array

// it create a new array with only elements that passes the test
// or satisfy the condition
// also allow function with same parameters as two others
// value, index, array
const arr41 = [1, 2, 4, 3, 5, 7, 4, 3, 7, 8];
let neww = arr41.filter(function (n) {
  if (n > 3) {
    return n;
  }
});
console.log(neww);
// or
//  if (n == 3) {
//   return n;
// }

const arr42 = [
  { name: "maham", age: 20, class: "12" },
  { name: "hammad", age: 19, class: "11" },
  { name: "hamza", age: 24, class: "120" },
];
const Anew = arr42.filter(function (
  Person // Pass object name in function
) {
  return Person.age < 20;
  //  don't use
  // if (Person.age < 20) {
  //   return Person.age;
  // }
});

console.log(Anew);

//  5------------REDUCE()
//  This method of array reduce an array to a single values by calculating the result when loop through array
// (accumulator, currentValue, index, array) these are the parameters allowed
// work from left to right

//  accumulator =>   the result get returned at the end, The total (the initial value / previously returned value
//  currentValue =>  current value of array
//  index=>          index of current item
//  array=>          the full array

const arr43 = [1, 2, 3, 4, 5];
let result = arr43.reduce(function (l, current) {
  return l + current;
});
console.log(result);

const arr44 = [22, 12, 13, 14, 22];
let val = arr44.reduce(function (acc, curr) {
  return acc + curr;
}, 0);
console.log(val);
// we can give the parameters to reduce function frst is function,
// The reduce() method can accept an initial value
// after completing it we initialize value of acc=0 before closing small bracket

//   6 ----------ReduceRight()\
// work from right to left

//    7-----EVERY()
// check if all/every the values satisfy the condition
//
const arr45 = [22, 41, 12, 11, 14];
let allabove18 = arr45.every(myfunction);
console.log(allabove18);
// come false as all don't accept the condition
function myfunction(value, index, array) {
  //parameters that are allowed in function
  return value > 18;
}

//  8-------SOME()
//  it check that if some of array values passes a condition
const arr46 = ["amal", "ana", "tabreez", "talha", "alisaa"];
let checki = arr46.some(namecheck);
console.log(checki);

function namecheck(value, index, array) {
  return value.startsWith("a");
}

//   9-----------Array.FROM()
// retrun an array object from
//   an iteratable object
//  and from any object with length property
// create an array from string
const arr47 = "TUBAMAHAMHAMMAD";
console.log(Array.from(arr47));
// Array.from also have a parameter that allow us to run function on each element of new array
// return an array not a single value like reduce function
const arr48 = [2, 3, 4, 5, 6, 7, 8];
let total = 0;
function nfunction(x) {
  return (total += x);
}
let arr49 = Array.from(arr48, nfunction);
console.log(arr49);
// function nfunction(total = 0, x) {
//   return total + x;
// }
// it do not work
// why ? because the array.from don't get the
// reduce function having (total/accumulator, value, index, array)
// take map function( value, index, array), so

//       10-------------Array.KEYS()
// create array iterator object in which
// It means that .keys() gives you a special object called an iterator —
// it doesn’t give you an array directly, but something that lets you step through the array one element at a time
// return the keys of array

// An iterator is an object that follows a rule:
// Every time you call .next(), it gives you the next value in the sequence.
// // It stops when all values are given
const arr50 = ["w", "x", "y", "z"];
let iterator = arr50.keys();
// console.log(iterator.next()); //{ value: 0, done: false }
// console.log(iterator.next()); //{ value: 1, done: false }
// console.log(iterator.next()); //{ value: 2, done: false }
// console.log(iterator.next()); //{ value: 3, done: false }
// console.log(iterator.next()); //{ value: undefined, done: false }
// console.log(iterator.next()); //{ value: undefined, done: false }
// we iterate over iterator using for of
for (let key of iterator) {
  console.log(key);
}

//     11---------------------Array.entries
// return an array iterator obj same as keys
// but in iterator object it iterate over key/value pairs
const arr51 = ["orange", "cake", "banana", "almonds"];
let v = arr51.entries();
for (let k of v) {
  console.log(k);
  // ans will be like thiss
  //   [0, "Banana"]
  // [1, "Orange"]
  // [2, "Apple"]
  // [3, "Mango"]
}

//  12------------Array.with
// an easy way to update element of array
// without altering orignal array
const arr52 = ["tuba", "ham", "hmad", "maham"];
let fullname = arr52.with(1, "hamza");
console.log(fullname);

//   13---------JavaScript Array Spread (...)
// The ... operator expands an array into individual elements
const q1 = ["Jan", "Feb", "Mar"];
const q2 = ["Apr", "May", "Jun"];
const q3 = ["Jul", "Aug", "Sep"];
const q4 = ["Oct", "Nov", "Des"];

const year = [...q1, ...q2, ...q3, ...q4];
console.log(year);

// can be used to copy an array
const arr53 = [1, 2, 3];
const arr54 = [...arr53];
console.log(arr54);

//  13-----------------Array.rest()
// it destruct the array and help to store rest values
const arr55 = ["Mango", "Banana", "Grapes", "Strawberry"];
[frstfruit, ...rest] = arr55;
console.log(frstfruit);
console.log(rest);

//              -----------------------------ARRAY CONST----------------------------
// javascript uses a new keyword const
//  for declaring arrays
// The keyword const is a little misleading.
// It does NOT define a constant array. It defines a constant reference to an array.
// Because of this, we can still change the elements of a constant array.

// an array declared with const cannot be reassigned
//  we just change element using array[index]= "valueto change"
// array declared with const must assigned a value to it
// const arr;
// array=[1,23,4,2]; will not work

// array declared with const have ================BLOCK SCOPE=============
// Array declared in one block is different
// from array declared in another block
// that's not the case with array declared with var keyword
//         const cars = ["Saab", "Volvo", "BMW"];
// Here cars[0] is "Saab"
//{
//const cars = ["Toyota", "Volvo", "BMW"];
// Here cars[0] is "Toyota"
//}
// Here cars[0] is "Saab"

// ----------------------------REDECLARING ARRAYS
//  array declared with the word var can be redeclared in same or differnet block or scope

// Redeclaring or reassigning an array to const, in the same scope, or in the same block, is not allowed:

// Example
// var cars = ["Volvo", "BMW"];     // Allowed
// const cars = ["Volvo", "BMW"];   // Not allowed
// {
//   var cars = ["Volvo", "BMW"];   // Allowed
//   const cars = ["Volvo", "BMW"]; // Not allowed
// }

// Redeclaring or reassigning an existing const array, in the same scope, or in the same block, is not allowed:

// Example
// const cars = ["Volvo", "BMW"];   // Allowed
// const cars = ["Volvo", "BMW"];   // Not allowed
// var cars = ["Volvo", "BMW"];     // Not allowed
// cars = ["Volvo", "BMW"];         // Not allowed

// {
//   const cars = ["Volvo", "BMW"]; // Allowed
//   const cars = ["Volvo", "BMW"]; // Not allowed
//   var cars = ["Volvo", "BMW"];   // Not allowed
//   cars = ["Volvo", "BMW"];       // Not allowed
// }

// Redeclaring an array with const, in another scope, or in another block, is allowed:

// Example
// const cars = ["Volvo", "BMW"];   // Allowed
// {
//   const cars = ["Volvo", "BMW"]; // Allowed
// }
// {
//   const cars = ["Volvo", "BMW"]; // Allowed
// }
