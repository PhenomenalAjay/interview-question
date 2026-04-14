const readline = require('readline');
const r1 = readline.createInterface({
    input : process.stdin,
    output : process.stdout
});
r1.question('eneter the word :',(word)=>{
    temp = ' ';
    for(let i = word.length-1;i>=0;i--){
        temp = temp + word[i];
    }
    console.log(temp);
    r1.close();
    
})