const readline = require('readline');
const r1 = readline.createInterface({
    input : process.stdin,
    output:process.stdout
});

r1.question("enter the range :",(input)=>{
    let num = parseInt(input);
    let a = 0;
    let b = 0 ;
    let c = 1;
    for(let i=1;i<=num;i++){
        console.log(b+" ");
        a= b+c;
        b =c ;
        c= a;

    }
    r1.close();
})