// function countVowels(str) {
//   for (const char of str) {
//     console.log(char);
//   }
// }

const countVow = (str) => {
  let count = 0;
  for (const char of str) {
    if (
      char === "a" ||
      char === "e" ||
      char === "i" ||
      char === "o" ||
      char === "u"
    ) {
      count++;
    }
  }

  return count;
};

// let arr = ["mumbai", "pune", "bangalore"];

// arr.forEach((val, idx, arr) => {
//   console.log(val, idx, arr);
// });

let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

let evenArr = arr.filter((val) => {
  return val % 2 === 0;
});

console.log(evenArr);

console.dir(document.body);
