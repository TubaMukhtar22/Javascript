// JAVASCRIPT DATES OBJECTS
//By default, JavaScript will use the browser's time zone and display a date as a full text string:
const d = new Date();
console.log(d);

const dw = new Date("2022-03-25");
document.getElementById("demo").innerHTML = dw;

//      9 WAYS TO CREATE DATE OBJECT
// 1-------new Date()
// create date object with current date and time
const frst = new Date();
console.log(frst);
//  2-------new Date(date String)
// create date object with the date string
const second = new Date("November 18,2025 11:12:09");
console.log(second);

// 3--------new Date(year, month, ...)
// create object with specified date and time
// 7 numbers are year, month , day, hours, minutes, seconds, millisecond
const thrd = new Date(2019, 0, 12, 6, 33, 29, 19);
console.log(thrd);
// months start from 0-11
// number above 11 will not generate an error but overflow to next year
const fourth = new Date(2018, 15, 24, 10, 33, 30);
console.log(fourth);
// will result 2019, 3rd month and so on....

// SAME WAY
// if we specify the days of month greater than the month total days
//  it will overflow to next month
const five = new Date(2018, 10, 36, 10, 33, 30);
console.log(five);
// result in 6th day of december

// Using 6, 4, 3, or 2 Numbers
// 6 numbers specify year, month, day, hour, minute, second:
// const d = new Date(2018, 11, 24, 10, 33, 30);

// 5 numbers specify year, month, day, hour, and minute:
// const d = new Date(2018, 11, 24, 10, 33);

// 4 numbers specify year, month, day, and hour:
// const d = new Date(2018, 11, 24, 10);

// 3 numbers specify year, month, and day:
// const d = new Date(2018, 11, 24);

// 2 numbers specify year and month:
// const d = new Date(2018, 11)

//IMP:::::::::::::: You cannot omit month. If you supply only one parameter it will be treated as milliseconds.

const six = new Date(2018);
console.log(six);

////////// --------------------------PREVIOUS CENTURYY-----------------
//  if yu use year value as 99, 9 it will
// think of it as 19**
// 99 will be 1999
// 9 will be 1909

//   --------------------------------JAVASCRIPT DATE
//javascript store dates as milliseconds added since january 1, 1970
// 01 January 1970 plus 100 000 000 000 milliseconds is:

const seven = new Date(100000000000);
console.log(seven);

// JAN 1, 1970 added 24 hours
const eight = new Date(86400000);
console.log(eight);
// will become Jan 2 after adding 24 hours

// -------------------------DISPLAYING DATES
// JS by default use toString method to convert date toString method
// Tue Jul 29 2025 11:06:06 GMT+0500 (Pakistan Standard Time) this is by default pattern

//even when we use date object in HTML it get converted to string using toString method
// No, you don’t have to use .toString() — JavaScript will automatically convert the Date object to a string when inserting it into HTML.

//   ---------------TODATE STRING
// to display string in more readable formatt
const nine = new Date();
let ten = nine.toDateString();
console.log(ten);
// The toUTCString() method converts a date to a string using the UTC standard:
const eleven = new Date();
let twleve = eleven.toUTCString();
console.log(twleve);
// The toISOString() method converts a date to a string using the ISO standard:
const thirteen = new Date();
let fourteen = thirteen.toISOString();
console.log(fourteen);

// ---------------------------JAVASCRIOT Date Formatt---------------------
// three ways to input the date
// ISO formatt YYYY-MM-DD (international standard)
// short date  dd/mm/yyyy
// long date "Mar 25 2015" or "25 Mar 2015"

// The ISO format follows a strict standard in JavaScript.
// The other formats are not so well defined and might be browser specific.

//      JavaScript Date Output(BY DEFAULT)
// Independent of input format, JavaScript will (by default) output dates in full text string format:
// Tue Jul 29 2025 12:06:03 GMT+0500 (Pakistan Standard Time)

//preffered (ISO FORMATT)
const fivteen = new Date("2015-03-25");
//Wed Mar 25 2015 05:00:00 GMT+0500 (Pakistan Standard Time)
console.log(fivteen);
// can be written without specifying date
// new date(YYYY-MM)
const sixteen = new Date("2015-03");
// Sun Mar 01 2015 05:00:00 GMT+0500 (Pakistan Standard Time)

//ISO Dates (Only Year)
//ISO dates can be written without month and day (YYYY):

const seventeen = new Date("2015");

//ISO dates can be written with added hours, minutes, and seconds (YYYY-MM-DDTHH:MM:SSZ):like 2015-08-12T12:00:00Z
// Z means with UTC timezone
//Wed Mar 25 2015 17:00:00 GMT+0500 (Pakistan Standard Time)
//  why 17:00:00??
//Your local time zone is GMT+5 (e.g., Pakistan Standard Time),

//So it converts and shows 17:00:00 (5:00 PM) local time
// how? 17:00:00PM? our time is 5 hours ahead than UCT so
// some 12PM in Pakistan
// and it is 5 hours ahead from pakistan so
//  to get UCT time we have to minus 5 hours from 12pm
// so after that 7Am come

// to modify the time relative to UCT remove Z and add +HH:MM
// or -HH:MM
const eighteen = new Date("2015-03-25T12:00:00-06:30");
// ans  Wed Mar 25 2015 23:00:00 GMT+0500 (Pakistan Standard Time)
// how it works
// 12:00:00 PM we calculate by formula
// local Time- Offset
//  12:00 PM-(-6:30)
// 12:00 + 6:30
// 18:30 (6:30 PM)
// now this convert it too local time
// 18:30 + 5:00
// 11:30 or(23:00:00)

//   ---------------------JAVASCRIPT SHORT DATE---------------------
// MM/DD/YYYY
//
const nineteen = new Date("03/25/2015");
console.log(nineteen);

// Warning:

// In some browsers, months or days with no leading zeroes may produce an error:
// const d = new Date("2015-3-25");
// The behavior of "YYYY/MM/DD" is undefined.
// Some browsers will try to guess the format. Some will return NaN.
// const d = new Date("2015/03/25");
// The behavior of  "DD-MM-YYYY" is also undefined.
// Some browsers will try to guess the format. Some will return NaN.
// const d = new Date("25-03-2015");

// ---------------------JAVASCRIPT LONG DATES----------------------------
//  MM DD YYYY

const twenty = new Date("Mar 25 2015");
console.log(twenty);
//day and month can be in any order
const twentyone = new Date("25 Mar 2015");
console.log(twentyone);

//Commas are ignored. Names are case insensitive:

const twentytwo = new Date("JANUARY, 25, 2015");
console.log(twentytwo);

// -------------------------------------DATE PARSING------------------------
//  if you have valid date string then you can use Date.parse()
// it give us milliseconds
// Date.parse() returns the number of milliseconds between the date and January 1, 1970:
const getmilsec = Date.parse("12 March 2012");
console.log(getmilsec);
//  we can use new Date(getmilsec ) to convert to date object

// -----------------------       NEW get DATE method           -------------------------------------
// new Date () return date object with current date and time
const twentythree = new Date();
console.log(twentythree);

//  ----------------getfullyear()
// this will return the year from date object
const twentyfour = new Date(); //can be new Date("2023-09-12")
console.log(twentyfour.getFullYear());

// ------------------getmonth()
// return month af date as a number
const twentyfive = new Date("2025-06-11");
//get a number of month 1 less as yu write as no start from 0-11
console.log(twentyfive.getMonth());

const twentysix = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
// to get month as a name
const twentyseven = new Date("2025-04-09");
console.log(twentysix[twentyseven.getMonth()]);

// ---------------------------------getDate Method()
// get the day of date as a  number(0-31)
const twentyeight = new Date("2025-03-12");
console.log(twentyeight.getDate());

// ---------------------------getHours Methd()
// get the hours of the day a number(0-23)
const twentynine = new Date("2025-03-12");
console.log(twentynine.getHours());
//always get 5 as UTC+5 as we don't give hours so just give 0:00+ 5 = 5

// ---------------------------getminutes Methd()
// get the minutes of the date as a number(0-59)
const thirty = new Date("2025-03-12");
console.log(thirty.getMinutes());
//always get 0 as UTC+5 as we don't give minutes so just give 00:00:00+ 5:00:00 = 5:00:00 minutes are still 00

// ---------------------------getSeconds Methd()
// get the seconds of the date as a number(0-59)
const thirtyone = new Date("2025-03-12");
console.log(thirtyone.getSeconds());
//always get 0 as UTC+5 as we don't give seconds so just give 00:00:00+ 5:00:00 = 5:00:00 seconds are still 00

// ---------------------------getmilliSeconds Methd()
// get the milliseconds of the date as a number(0-999)
const thirtytwo = new Date("2025-03-12");
console.log(thirtytwo.getMilliseconds());
//always get 0 as UTC+5 as we don't give milliseconds so just give 00:00:00:000+ 5:00:00:000 = 5:00:00:000 milliseconds are still 00

// // ---------------------------getDay Methd()
// get the weekday of the date as a number(0-6)
const thirtythree = new Date();
console.log(thirtythree.getDay());

// to get the name of day
const thirtyfour = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const getday = new Date();
console.log(thirtyfour[getday.getDay()]);

// -------------------------get Time()
// get time in milliseconds since JAN 1, 1970
const thirtyfive = new Date();
console.log(thirtyfive.getTime());
// Get time of specific date in ms
// getTime() is an instance method because it works only after creating a Date object using new Date().

//  --------------------------Date.now()
// return the number of milliseconds since JAN 1, 1970
const thirtysix = Date.now();
console.log(thirtysix);
// Get current time in ms
// A static method is called on the class itself, not on instances.
// Does not accept any arguments
// Simply returns the current timestamp (milliseconds since 1970)

// ------------------------------getTimeZoneOFFset method
// give difference in mins between UTC and local time
const thirtyseven = new Date();
let diff = thirtyseven.getTimezoneOffset();
console.log(diff);

//--------------------------------------Set Date Methods-----------------------------

//set the date(year,month, day, hours, minutes, seconds, milliseconds)
// for a date object

// ------------------------------setFullyear
// same as getFullYear
// set the year of date object
const thirtyeight = new Date("April 12, 2025");
thirtyeight.setFullYear(2000);
// console.log(thirtyeight.setFullYear(2000)); this just give milliseconds to get datestring do as i did
// or after thirtyeight.setFullYear(2000); do
// console.log(thirtyeight.toString())
// by this way you get right answer
console.log(thirtyeight);

// i optionally set month and day
const thirtynine = new Date("April 12, 2025");
// thirtynine.setFullYear(year, month, date);
thirtynine.setFullYear(2000, 11, 3);
console.log(thirtynine);

// ------------------Set MOnth()
// set the month of the date object
const fourty = new Date();
fourty.setMonth(7);
console.log(fourty);

// -----------------SetDate()
// set the date of the Date object(1-31)
const fone = new Date();
// this get the current date
fone.setDate(23);
console.log(fone);

// this can also be used to add days to a date
const ftwo = new Date();
// this get the current date

ftwo.setDate(ftwo.getDate() + 15);
console.log(ftwo);

// -------------------SetHours()
// set the hours of the date object(0-23)
const fthree = new Date();
// this get the current date
fthree.setHours(12);
console.log(fthree);
// it can be use to set the minutes and secnds
// fthree.setHours(12,54,02);

//  ------------------SetMinute()
// set the minutes of date object(0-59)
const ffour = new Date();
// this get the current date
ffour.setMinutes(34);
console.log(ffour);

//  ------------------SetSecond()
// set the minutes of date object(0-59)
const ffive = new Date("March 3,2025");
// this get the current date
ffive.setSeconds(22);
console.log(ffive);

// ------------------------------------Date Comparison
let text = "";
const daytoday = new Date();
// const day2 = new Date("2026, 0, 19"); wrong way
const day2 = new Date(2026, 0, 19);
if (daytoday < day2) {
  // 2025<2026
  text = "this year is after 2026";
} else {
  text = "this year is before 2026";
}
console.log(text);
