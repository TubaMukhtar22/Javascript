// BREAK AND CONTINUE STATEMENTS IN JS
// break statement get/jump out of the loop
// continue statement iterate/jump  over a single iteration

// break jump out of the loop
let i = 1;
for (; i < 10; ) {
  if (i == 3) {
    break;
    // jump out of the loop and execute statement after loop if any
  }
  console.log(i);
  i++;
}
console.log("Jumped out of the loop");

// Continue statement break out of the  one iteration
// of loop for which a certain conition come true
let j = 1;
for (; j < 10; ) {
  if (j == 3) {
    continue;
    // jump out of the loop just one iteration
  }
  console.log(j);
  j++;
}
console.log("Jumped out of the loop");

// they both are only the js statement that jump out of the code block

// -----------------------------------JS LABELS
// SYNTAX IS 
//  Labelname:
// statements

// Syntax:

// break labelname;
// continue labelname;