// finding my age using birthdate
// function that take birthdate as argunment
function myAge(birthdateis) {
  let today = new Date();
  let birthdate = new Date(birthdateis);
  // getting years , month and days
  let year = today.getFullYear() - birthdate.getFullYear();
  let month = today.getMonth() - birthdate.getMonth();
  let days = today.getDate() - birthdate.getDate();

  //if days are negative means today day is smaller than the birthday
  if (days < 0) {
    month--;
    days = days + new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    // get last date of previous month as 0 at date place means 0 august=31 july
  }
  // adjusting months
  // if birthdate month is greater than the todays month then
  // their difference come negative so
  if (month < 0) {
    year--;
    month = month + 12;
  }
  return {
    year: year,
    month: month,
    days: days,
  };
}
const userInput = prompt("Enter your birthdate in YYYY-MM-DD");
let age = myAge(userInput);
console.log(
  `Your age is : ${age.year} years, ${age.month} months and ${age.days} days`
);
