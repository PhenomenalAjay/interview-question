const readline = require('readline');
const r1 = readline.createInterface({
    input : process.stdin,
    output : process.stdout
});
r1.question("enter the number :",(input)=>{
    let num = parseInt(input);
    let  temp = 0 ;
    for ( let i = 1;i<=num;i++){
        temp = temp + i;
    }
    console.log("the sum of the given number is :",temp);
    r1.close();
})