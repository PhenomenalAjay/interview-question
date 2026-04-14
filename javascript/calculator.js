const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Enter first number: ', (num1Str) => {
  const num1 = parseInt(num1Str);
  rl.question('Enter second number: ', (num2Str) => {
    const num2 = parseInt(num2Str);
    rl.question('Enter operator (+, -, *, /): ', (operator) => {
      let result;
      if (operator === '+') {
        result = num1 + num2;
      } else if (operator === '-') {
        result = num1 - num2;
      } else if (operator === '*') {
        result = num1 * num2;
      } else if (operator === '/') {
        if (num2 !== 0) {
          result = num1 / num2;
        } else {
          console.log('Error: Division by zero is not allowed.');
          rl.close();
          return;
        }
      } else {
        console.log('Invalid operator');
        rl.close();
        return;
      }
      console.log('Result: ', result);
      rl.close();
    });
  });
});
