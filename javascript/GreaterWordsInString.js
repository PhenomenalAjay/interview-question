const readline = require('readline');
const r1 = readline.createInterface({
    input : process.stdin,
    output : process.stdout
});
r1.question("enter the string :",(input)=>{
    let words = input.split(" ");
    if(words.length >=2){
        if(words[0].length > words[1].length){
            console.log(words[0]+" is greater than "+words[1]);
        }else{
            console.log(words[1]+" is greater than "+words[0]);
        }
    }else{
        console.log("enter valid string");
    
    }
    r1.close();
})