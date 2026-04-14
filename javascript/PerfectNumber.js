const readline = require('readline');
const r1 = readline.createInterface({
    input : process.stdin,
    output : process.stdout
});
r1.question ("enter the number :",(input)=>{
    let num = parseInt(input);
    let temp = 0 ;
    for(let i =1 ;i<num ;i++){
        if(num%i==0){
            temp = temp + i;
        }
    }
    if(num==temp){
        console.log("perfect number");
    }else{
        console.log("not a perfect number");
    }
    r1.close();
})