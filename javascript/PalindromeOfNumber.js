const readline =require('readline');
const r1 = readline.createInterface({
    input : process.stdin,
    output:process.stdout
});
r1.question("enter the number :",(input)=>{
    let num = parseInt(input);

    let rem = 0 ;
    let temp = 0;
    let mem = num;
    while(num>0){
        rem = Math.floor(num%10);
        temp = Math.floor(temp*10 + rem);
        num = Math.floor(num/=10);
    }
    if(mem==temp){
        console.log("is palindrome")
    }else{
        console.log("is not palindrome")
    }
    r1.close();
})