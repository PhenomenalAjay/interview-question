const readline = require('readline');
const r1 = readline.createInterface({
    input : process.stdin,
    output:process.stdout
});
r1.question("enter the number :",(input)=>{
    let num = parseInt(input);
    if(num%2==0){
        console.log("the given number is even number");
    }else{
        console.log("the given number is odd number");
    }
    r1.close();
})