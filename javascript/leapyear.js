const readline = require('readline');
const r1 = readline.createInterface({
    input : process.stdin,
    output : process.stdout
});
r1.question("enter the year:",(input)=>{
    let year = parseInt(input);
    if (year%4==0){
        if(year%100==0){
            if(year%400==0){
                console.log("leap year");
            }else{
                console.log("not leap year");
            }
        }else{
            console.log("leap year");
        }
    }else{
        console.log("not leap year");
    }
    r1.close();
})