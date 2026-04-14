const readline = require('readline');
const r1 = readline.createInterface({
    input : process.stdin,
    output: process.stdout
});
    r1.question("enter the number :",(input)=>
    {
        let num = parseInt(input);
        let temp = 1;
        for (let i=1;i<=num;i++){
            if(num==0){
                console.log("the factorial should not be zero");
            }else if (num>0){
                temp = temp * i;
            }
        }
        console.log("the factorial of the given number is :",temp);
            r1.close();
    })