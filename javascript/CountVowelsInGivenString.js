const readline = require('readline');
const r1 = readline.createInterface({
    input:process.stdin,
    output:process.stdout
});
r1.question("enter the String :",(input)=>{
    let word = input.toLowerCase();
    let vowels = ['a','e','i','o','u'];
    let count = 0;

    for(let i=0;i<word.length;i++){
        if(word[i]==vowels[0] || word[i]==vowels[1] || word[i]==vowels[2] || word[i]==vowels[3] || word[i]==vowels[4]){
            count++;
        }
    }
    console.log("the number of vowels in the given string is :",count);
        r1.close();
})