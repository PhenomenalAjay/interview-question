const readline = require('readline');
const r1 = readline.createInterface({
    input : process.stdin,
    output : process.stdout
});
r1.question("enter the numbers :", (input)=>{
    let num = parseInt(input);
    let rem = 0 ;
    let temp = 0;
    while(num>0){
        rem = Math.floor(num%10);
        temp = temp*10 + rem;
        num = Math.floor(num/10);
    }
    console.log(temp);
    r1.close();
})