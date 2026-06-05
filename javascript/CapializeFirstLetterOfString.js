let input = "hello world";
    let str = input.split(" ");
    let word1 = "";
    let word2 = "";
    if(str.length >= 2){
        word1 = str[0].substring(0,1).toUpperCase() + str[0].substring(1);
        word2 = str[1].substring(0,1).toUpperCase() + str[1].substring(1);
    } 
    console.log(word1 + " " + word2);
    
