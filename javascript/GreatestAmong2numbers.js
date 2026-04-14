const readline = require('readline');
const r1 = readline.createInterface({
    input : process.stdin,
    output : process.stdout
});

r1.question("enter the first number :", (input1) => {
    const a = parseInt(input1);
    r1.question("enter the second number :", (input2) => {
        const b = parseInt(input2);

        if (a == b) {
            console.log(a+" is equal to"+b);
        } else if (a > b) {
            console.log(a+" is Greater");
        } else if (a < b) {
            console.log(b+" is Greater");
        } else {
            console.log("enter valid number");
        }
        r1.close();
    });
});
