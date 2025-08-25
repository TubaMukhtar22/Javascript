// now we calculate most frequent word in paragraph
function mostfrequent(fword) {
  let splitword = fword
    .toLowerCase()
    .replace(/[.,!?]/g, " ")
    .split(" ");

  //   creating map to count
  let map = new Map();
  for (let words of splitword) {
    if (map.has(words)) {
      map.set(words, map.get(words) + 1);
      // if word is present in map already then we add 1 to value of that "word"
    } else {
      map.set(words, 1);
      // if word is not present in map give it value 1
    }
  }
  let max = 1;
  let frequent = "";
  for (let [key, value] of map.entries()) {
    if (value > max) {
      max = value;
      frequent = key;
    }
  }
  //console.log(`most frequent word is ${frequent} and its value is ${max}`);

  return { map, max, frequent };
}
const userInput = prompt("Enter Paragraph");
const word = mostfrequent(userInput);
console.log(
  `Most frequent word is ${word.frequent} and it has a value of ${word.max}`
);
