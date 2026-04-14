const readline = require('readline');
const r1 = readline.createInterface({
    input:process.stdin,
    output:process.stdout
});
r1.question("enter the range :",(input)=>{
    let num = parseInt(input);
    let evenCount = 0;
    let oddCount = 0;
    for(let i=1;i<=num;i++){
        if(i%2==0){
            evenCount++;
        }else{
            oddCount++;
        }
    } 
    console.log("the number of even numbers in the given range is :",evenCount);
    console.log("the number of odd numbers in the given range is :",oddCount);
    r1.close();
})