// ______________________________MODULES IN JS____________________________________________
// common and easy concept in js
// allow us to break our code in separate files
// this make easier to maintain a code basse
// code are imported from other files
// for this whole to work we have to give type="module" in <script></script>tag
//

// modules with function and variables
// can be stored in external files
// i am making a file named message.js to clear this concept

// now importing the variable and function
// Named Export()
// import the way
import { var1, var2 } from "./mesage.js";
import siblings from "./mesage.js";
console.log(var1);
console.log(var2);
siblings();
