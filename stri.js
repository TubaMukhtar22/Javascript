// Strings are for storing text

// Strings are written with quotes
// A JavaScript string is zero or more characters written inside quotes.

let frst_Name = "Tuba";
console.log("Printing the string:" + frst_Name);
// indexing the string
// just like array
// T u b a   M u k h t a r
// 0 1 2 3 4 5 6 7 8 9 10 11
console.log(frst_Name[frst_Name.length - 1]);
console.log(frst_Name.length);

//                                     [TEMPLATE STRING]
//String enclosed inside backticks
// `text`
// Templates allow single and double quotes inside a string:
let teb = `He's often called "Johnny"`;
console.log(`I am "Template string" that allow both single and double quotes.`);
// it allow multi lines of strings
// we dont have to breakk it
let t = `The quick
brown fox
jumps over
the lazy dog`;
console.log(t);
//                                     [INTERPOLATION CONCEPT]
// interpolation mean inserting variable or expressions directly in strings
//SYNTAX :    ${....}
let m_name = "Tuba";
let m_lname = "Mukhtar";
let m_age = 25;
let m_fullname = function () {
  return m_name + " " + m_lname;
};
// if want to use function() inside string it should return a value
// not print like by using console.log
let message = ` My name is ${m_fullname()} and i am ${m_age} years old`;
console.log(message);

//                                        [VARIABLE SUBSTITUTION]
let h_name = "Hammad";
let h_lname = "Mukhtar";
let fu_name = `My name is ${h_name} ${h_lname}`;
console.log(fu_name);
//

//                                        [EXPRESSION SUBSTITUTION]
let p1 = 10;
let p2 = 10;
let cal = `Answer of expression is ${p1 * p2} `;
console.log(cal);
// not supported in INTERNET EXPLORER

//                                      [ ESCAPE CHARACTER]
// AS we know we can't use same quotes inside our string by which it was closed so
//
// console.log(
//   "This will be choped here "NOT Take this" so use the escape character "
// );
// inorder to insert the double quotes
let f = 'We are the so-called  "Vikings" from the north.';
// The string will be chopped to "We are the so-called ".

// To solve this problem, you can use an backslash escape character.

// The backslash escape character (\) turns special characters into string characters:

// Code	Result	Description
// \'	   '	Single quote
// \"	   "	Double quote
// \\	   \	Backslash

console.log(
  'This will be choped here "NOT Take this" so use the escape character'
);
// we use \\ to show a single \ in our sentence
let text = "The character \\ is called backslash.";
console.log(text);

//                                        [BREAKING LONG LINES]
// developers avoid to use long string lines so we use
// string addition to break line
// like
console.log(
  "Hello I have write a long paraa" + " that should be break at some point "
);

//                                       [ STRING AS OBJECT]
// but generally don't  use string as object
// bcz Strings and objects cannot be safely compared after that
let x = "John"; //x is string
let y = new Object("John"); //y is an object
console.log(typeof x);
console.log(typeof y);
// x==y comes true but should not come true
console.log(x == y);
// x===y now comes false but should not come
console.log(x === y);

// think of it
// why both == and === for them come false
let a = new String("John");
let b = new String("John");
console.log(a === b);
// Comparing two JavaScript objects always returns false

//                                 [STRING METHODS]
// always create new strings don't alter the same string
// if we give " tuba "
// then trim() for example create a new string "tuba"
// that we have to store in a new variable

//                          [ EXTRACTING THE STRING CHARACTER ]
// 4 methods
// String   at(0)
// String   charat(0)
// String   charCodeat(0)
// Property access [3] like array

let test = "HELLO HELLO!";
console.log(test.at(-5));
console.log(test.charAt(0));
console.log(test.charCodeAt(4));
console.log(test.charAt(test.length - 2));

// HOW IT WORKS console.log(test.charAt(test.length - 2));
// "HELLO HELLO!"
// test.length === 12
// 12 - 2 = 10
// test.charAt(10)

// This gives the character at index 10, which is:

// Indexing:
// 0 → H
// 1 → E
// 2 → L
// 3 → L
// 4 → O
// 5 → (space)
// 6 → H
// 7 → E
// 8 → L
// 9 → L
// 10 → O
// 11 → !

//  The at() method is a new addition to JavaScript.
// It allows the use of negative indexes while charAt() do not.
//  Now you can use myString.at(-2) instead of charAt(myString.length-2).

console.log(test[7]); //give E
// Property access might be a little unpredictable:
// It makes strings look like arrays (but they are not)
// If no character is found, [ ] returns undefined, while charAt() returns an empty string.
// It is read only. str[0] = "A" gives no error (but does not work!)
const v = "S";
console.log(v[0]);
//if want to push "Y" at index 0 it is not possible as strings look like array but not actually
v[1] = "B";
console.log(v);
// don't give error but also change (SB) is imposssible

//concat() joins two or more strings:

// Example
// let text1 = "Hello";
// let text2 = "World";
// let text3 = text1.concat(" ", text2);
// The concat() method can be used instead of the plus operator. These two lines do the same:

Example;
text = "Hello" + " " + "World!";
text = "Hello".concat(" ", "World!");

//  All string methods return a new string. They don't modify the original string.
// Formally said:
// Strings are immutable: Strings cannot be changed, only replaced.
//                               [ EXTRACTING STRING PARTS ]
// slice(start, end)
// substring(start, end)
// substr(start, length)

//                   1--------Slice(start, end)
// it will slice our variable name to indexes till that we want
//                0---starting index, 4-----ending index ,not included
const fu_Name = "Tuba Mukhtar";
let short_name = fu_Name.slice(0, 4);
console.log(short_name);
// case 2
// just give one value and it will print from that till end
let print_full = fu_Name.slice(0);
console.log(print_full);
// also take - values
const nam = "Malaika";
let m = nam.slice(-3); //7-3= 4 give from 4 index to end
console.log(m);

let my_n = "Maham Mukhtar";
console.log(my_n.length);
console.log(my_n.slice(0, 13));
console.log(my_n[0]); //1
console.log(my_n[1]); //2
console.log(my_n[2]); //3
console.log(my_n[3]); //4
console.log(my_n[4]); //5
console.log(my_n[5]); //6
console.log(my_n[6]); //7
console.log(my_n[7]); //8
console.log(my_n[8]); //9
console.log(my_n[9]); //10
console.log(my_n[10]); //11
console.log(my_n[11]); //12
console.log(my_n[12]); //13
// So length is 13

//                    2-----------Substring(start, end)
// same as slice but do not take - values

let subs_name = fu_Name.substring(0, 4); //give Tuba same as slice
console.log(subs_name);
let subs_name1 = fu_Name.slice(0);
console.log(subs_name1);

//                    3---------------Substr(start, length)
//  difference is that second parameter tell that how much length we have to extract
const subs_check = "Take this Banana";
console.log(subs_check.substr(5, 4));
// now sybstr is depreceated in new JS
// so i will not learn more about it

//                               [ Remaining METHODS ]
//            1----TRIM()
//  remove spaces
//   give a new string
//     so we have to store it in a new variable
let last_Name = "  Mukhtar   ";
// added five spaces()
console.log(last_Name);
console.log(last_Name.length);
let new_string = last_Name.trim();
console.log(new_string);
console.log(new_string.length);

// trimStart() just remove white spaces from start
let ts = "    Tuba   ";
console.log(ts);
console.log(ts.length);
// it give a new string so we should store it in new variable
console.log(ts.trimStart());
console.log(ts.trimStart().length);

// trimEnd()  just remove from end
let te = "     Tuba   ";
console.log(te);
console.log(te.length);
// it give a new string so we should store it in new variable
console.log(te.trimEnd());
console.log(te.trimEnd().length);

//             2------toUppercase()
let full_Name = "Tuba Mukhtar";
let f_name = full_Name.toUpperCase();
console.log(f_name);

//             3-------toLowerCase()
let degree_name = "BS COMPUTER SCIENCES";
let d_name = degree_name.toLowerCase();
console.log(d_name);

//             4-------concat()
let t1 = "this concat method will";
let t2 = " concatenate strings";
console.log(t1.concat("" + t2));
// used for concatenation
// in place of concat method we simply use the + operator for cancatenation

//             5-----------PadString()
// padStart(length to be reached, string to be added at start)
// this will add pad given string to start of our string
let pstart = "3";
console.log(pstart.padStart(4, "2"));

//              6----------PadEnd()
// padEnd(length to be reached, string to be added at end)
// this will add pad string to end of our string
const pend = "6";
// should make a new variable to store new string
console.log(pend.padEnd(5, "0"));

//pad added to string but if you want to add padstart or end to a number
// frst convert num to string
const number = 5;
let st = number.toString();
console.log(st.padStart(6, "9"));

//              7---------repeat(number of times to repeat/count)
// syntax    string.repeat(count)
const txt = "Hello World!";
console.log(txt);
// repeat give new string containing the copies of string
// don't change orignal string
// make a new one
let result = txt.repeat(5);
console.log(result);

//              8-----------replace()
// string.replace(searchValue, replaceValue)
// replace string with previous string
// don't change the given string give a new sring
const text1 = "My name is Tuba";
console.log(text1);
let result1 = text1.replace("Tuba", "Tuba Mukhtar");
console.log(result1);
// by default it only change frst match
const text2 = "Change only frst Tuba not second Tuba";
console.log(text2);
let result2 = text2.replace("Tuba", "Tuba Mukhtar");
console.log(result2);
//
// to change all matches use /string/g g->Global
const text3 = "Change frst Tuba also second Tuba";
console.log(text3);
let result3 = text3.replace(/Tuba/g, "Tuba Mukhtar");
console.log(result3);

// // by default it is case sensitive to make insensitive  use /string/i
const text4 =
  "Change frst Maham also second Maham without being case sensitive";
console.log(text4);
let result4 = text4.replace(/maham/i, "Maham Mukhtar");
console.log(result4);

//           9---------------replaceAll()
// replce all given string with previous one
let text5 = "I love cats. Cats are very easy to love. Cats are very popular.";
//text5 = text5.replaceAll("Cats", "Dogs");
// RECOMMENDED
text5 = text5.replaceAll(/Cats/g, "Dogs");
text5 = text5.replaceAll(/cats/g, "dogs");
console.log(text5);

//             10------------split()
// split at comma split(",")
// split at line split("|")
// split at comma split(",")
// split on space split(" ")
let text6 = "H A M A D";
console.log(text6);
// converted to array
let result6 = text6.split(" ");
console.log(result6);

let text7 = "Tuba";
//text5 = text5.replaceAll("Cats", "Dogs");
// RECOMMENDED
const array = text7.split(""); //split all ["T", "u", "b", "a"]
let split_text = "";
for (let i = 0; i < array.length; i++) {
  split_text = split_text + array[i] + " ";
}

console.log(split_text);

//                                 [ String Search methods]
//                        1------------------------- INDEX OF()
// js give the index of frst occurrence of string using it
const para = "JS return the position of this 'locate' here";
let res = para.indexOf("locate"); //give 32
console.log(res);
// Index :  0  → J
// Index :  1  → S
// Index :  2  → [space]
// Index :  3  → r
// Index :  4  → e
// Index :  5  → t
// Index :  6  → u
// Index :  7  → r
// Index :  8  → n
// Index :  9  → [space]
// Index : 10  → t
// Index : 11  → h
// Index : 12  → e
// Index : 13  → [space]
// Index : 14  → p
// Index : 15  → o
// Index : 16  → s
// Index : 17  → i
// Index : 18  → t
// Index : 19  → i
// Index : 20  → o
// Index : 21  → n
// Index : 22  → [space]
// Index : 23  → o
// Index : 24  → f
// Index : 25  → [space]
// Index : 26  → t
// Index : 27  → h
// Index : 28  → i
// Index : 29  → s
// Index : 30  → [space]
// Index : 31  → '
// Index : 32  → l  ← this is where `"locate"` starts
// Index : 33  → o
// Index : 34  → c
// Index : 35  → a
// Index : 36  → t
// Index : 37  → e
// Index : 38  → '
// Index : 39  → [space]
// Index : 40  → h
// Index : 41  → e
// Index : 42  → r
// Index : 43  → e
const para1 = "Index of 'locate' is 10 here";
let res1 = para1.indexOf("locate"); //give 10
console.log(res1);

// /Both indexOf(), and lastIndexOf() return -1 if the text is not found
// Both methods accept a second parameter as the starting position for the search:

let para3 = "Please locate where 'locate' occurs!";
let index = para3.indexOf("locate", 15);
console.log(index); //give 21
//it start searching from index 15 leave the indexes before it and when
// it find the work print it
// it does'nt mean it do not count those just
// start searching index from 15
// serach forward from 15 to onward

//                       2----------------------------lastindexOF()
const para2 = "please locate where the 'locate' is";
let res2 = para2.lastIndexOf("locate"); //give 25
console.log(res2);
// Both indexOf(), and lastIndexOf() return -1 if the text is not found
// Both methods accept a second parameter as the starting position for the search:
let para4 = "Please locate where 'locate' occurs!";
let index1 = para4.lastIndexOf("locate", 15);
console.log(index1); //give 7
//it start searching from index 15 leave the indexes before it and when
// it find the work print it
// it does'nt mean it do not count those just
// start searching index from 15
// serach backward from 15 to 0

//                       3-----------------------------------SEARCH()
// Work same as the index of
// give the position of frst occurrence of the string in string
let para5 = "search give frst occurrence of locate not second 'locate' occurs!";
let index2 = para5.search("locate");
console.log(index2); //give 31

// Did You Notice?
// The two methods, indexOf() and search(), are equal?
// They accept the same arguments (parameters), and return the same value?
// The two methods are NOT equal. These are the differences:
// The search() method cannot take a second start position argument.
// The indexOf() method cannot take powerful search values (regular expressions)

//                      4----------------------------------MATCH()
// "ain" or /ain/  just give the frst match
// /ain/g get all matches for small ain
// /ain/gi get all matches without being case sensitive
// it return an array containing all the match results

let tt = "The rain in SPAIN stays mainly in the plain";
const myArr = tt.match("ain");
console.log(myArr);

let para6 = "match just give frst match of this match para";
let mtch = para6.match(/tch/);
console.log(mtch);
// IMPORTANT
// there is a difference that when we just use simple match "ain" or /ain/
// we got info like ['ain', index: 5, input: 'The rain in SPAIN stays mainly in the plain', groups: undefined]
// called match object
// but this is not done while using /ain/g

// -----------FOR GLOBAL MATCH
let ttt = "The rain in SPAIN stays mainly in the plain";
const myArr1 = ttt.match(/ain/g);
console.log(myArr1);
// ["ain", "ain", "ain"] give this type of result

// ------------FOR BEING INSENSITIVE IN case
let tttt = "The rain in SPAIN stays mainly in the plain";
const myArr2 = tttt.match(/ain/gi);
console.log(myArr2);

//                      5------------------------------------MATCHALL()
// .matchAll() is similar to .match() but:
// It finds all matches
// And gives detailed match info (like index, input, etc.)
// always take expressions /ain/g not simple string /ain/
//also takess "ain"
// It returns an iterator (not an array directly)
let t_5 = "The rain in SPAIN stays mainly in the plain";
const iterator = t_5.matchAll("ain"); //const matches = Array.from(t_5.matchAll(/ain/gi));
console.log(iterator); //console.log(matches);

// don't give results directly
//1-- we have to loop through it       //2--or have to make array by Array.from() method
for (let match of iterator) {
  console.log(match);
}

//                  6--------------------------------------include()
// return true if specified string/pattern is in given string
//otherwise false
// Casesensitive
let str = "Hello World, welcome to the universe";
let fnd = str.includes("World");
console.log(fnd);
// also take second parameter
// include(pattern to search, starting index)
let str1 = "Hello World, welcome to the universe";
let fnd1 = str1.includes("World", 5);
console.log(fnd1);

//                   7-----------------------startsWith()
// return true if para or sentence starts with specifies string
// otherwise return false
// Case Sensitive
let mytext = "Hello World";
let check = mytext.startsWith("Hello");
console.log(check);

// also take second or start parameter
// startsWith(value to check, start index to check)

let mytext1 = "Hello World,welcome to universe";
let check1 = mytext1.startsWith("World", 6);
// WHAT IT DO
// it check that is word "World" is at start at index 6
// if yes
// return true
// return true if start index given is 6 false on rest
console.log(check1);

//                 8-------------------------endsWith()
// work same just find that the string ends with the
// item specified
// if yes return true, else
// return false
let mytext2 = "Hello World";
let check2 = mytext2.endsWith("World");
console.log(check2);

// also take second parameter
let mytext3 = "Hello world, welcome to the universe.";
let re = mytext3.endsWith("world", 14); //give false
console.log(re);
// check weather frst 11 char ends with world

//           ---------------------------------------isWellFormed()
// this method return true if string is formed well
let tex = "Hello world!";
let r = tex.isWellFormed();
// A string is not well formed if it contains lone surrogates.
let tex1 = "Hello World \uD800";
let r1 = tex1.isWellFormed();

//           -----------------------------------------toWellFormed()
// this method return a new string where all lone surrogates replace with the Unicode replacement character (U+FFFD)
let tex2 = "Hello World \uD800";
let r2 = tex2.toWellFormed();
