const readline = require('readline');
const r1 = readline.createInterface({
    input : process.stdin,
    output: process.stdout
});
r1.question("enter a string : ",(input)=>{
    let str = input;
    r1.question("enter the starting index : ",(start)=>{
        r1.question("enter the ending index : ",(end)=>{
            console.log(str.substring(start,end));
            r1.close();
        })
    })
})