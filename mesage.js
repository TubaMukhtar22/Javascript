// making function or variables to import from mdule file
// export are of two type
// Named Export
// Default Export

// Named Export
const var1 = "Tuba Mukhtar"; //can be export const var1="Tuba Mukhtar" known as IN-LINE
const var2 = "Hamza Mukhtar";
export { var1, var2 }; //all once at bottom

// DEFAULT EXPORT
function siblings() {
  let child1 = "Tuba";
  let child2 = "Hamza";
  let child3 = "Maham";
  let child4 = "Hamad";
  console.log(`Siblings are: ${child1}+ ${child2}+ ${child3}+ ${child4}`);
}
export default siblings;
