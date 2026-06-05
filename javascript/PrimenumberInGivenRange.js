const readline = require('readline');
const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
r1.question('enter the num1 :', (input1) => {
    let num1 = parseInt(input1);
    r1.question('enter the num2 :', (input2) => {
        let num2 = parseInt(input2);
         for(let i=num1; i<=num2; i++){
            if(i%2!=0){
                console.log(i+" ");
            }
        }
            r1.close();
    });
})