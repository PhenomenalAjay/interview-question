const readline = require('readline');
const r1 = readline.createInterface({
    input : process.stdin,
    output : process.stdout
});
r1.question("enter the number : ",(input)=>{
    let num = parseInt(input);
    let rem = 0 ;
     let temp = 0 ;
     let length = num.toString().length;
     for(let i = 0 ;i<=length;i++){
        rem = num%10;
        temp += rem ;
        num = Math.floor(num/10);
    
     }
    console.log(temp);
    r1.close();
})