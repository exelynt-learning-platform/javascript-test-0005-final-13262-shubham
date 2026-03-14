let num = 1;
for (let i = 1; i <= 5; i++) {
  let row = "";
  for (let j = 0; j < i; j++) {
    row += num;
    if (j < i - 1) row += " ";
    num++;
  }
  console.log(row);
}
