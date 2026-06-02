function generateHash(string) {
  let change = string.split(" ");
  change = change.map((word) => word.replace(word[0], word[0].toUpperCase()));
  change = `#${change.join("")}`;
  return change;
}

console.log(generateHash("hi my name is ezzbyte"));
