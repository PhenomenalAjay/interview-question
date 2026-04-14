const readline = require('readline');

const r1 = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

r1.question("Enter the number : ", (input) => {
  let num = parseInt(input);
  let length = num.toString().length;
  let temp = 0;
  let rem = 0;
  let mem = num;

  for (let i = 0; i < length; i++) {
    rem = Math.floor(num % 10);
    temp += Math.pow(rem, length);
    num = Math.floor(num / 10);
  }

  if (mem === temp) {
    console.log("the given number is armstrong number");
  } else {
    console.log("the given number is not armstrong number");
  }

  r1.close();
});
