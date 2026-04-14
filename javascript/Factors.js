const readline = require('readline');
const r1  = readline.createInterface({
    input : process.stdin,
    output: process.stdout
});
r1.question("enter the number :",(input)=>{
    let num = parseInt(input);
    for ( let i=1;i<=num;i++){
        if(num%i==0){
            console.log(i);
        }
    }
    r1.close();
})