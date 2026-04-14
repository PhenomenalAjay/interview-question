const readline = require('readline');
const r1 = readline.createInterface({
    input : process.stdin,
    output : process.stdout
});
r1.question('enter the number :',(input)=>{
    let num = parseInt(input);
    let isPrime= false ;

    for(let i = 2;i<num;i++){
        if(num%i==0){
            isPrime = true;
        }
    }
    if(isPrime==false){
        console.log("the given number is prime number");
    }else{
        console.log("the given number is not prime number");
    }
    r1.close();
})