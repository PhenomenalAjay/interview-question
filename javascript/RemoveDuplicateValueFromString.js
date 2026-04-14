const readline = require('readline');
const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

r1.question("Enter the string: ", (input) => {
    let str = input.split('');
    
    for (let i = 0; i < str.length; i++) {
        for (let j = i + 1; j < str.length; j++) {
            // If a duplicate is found
            if (str[i] === str[j]) {
                str.splice(j, 1); // Remove the duplicate at index j
                j--; // Step back so we don't skip the next character after the splice
            }
        }
    }
    
    console.log("Result:", str.join(''));
    r1.close();
});