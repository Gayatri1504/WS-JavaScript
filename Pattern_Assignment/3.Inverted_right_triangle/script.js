let rows = 5;
for (let i = rows; i >= 1; i--) {
  let line = "";
  for (let j = 0; j < i; j++) {
    line += "* ";
  }
  console.log(line);
}