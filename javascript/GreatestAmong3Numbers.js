const readline = require('readline');
const r1 = readline.createInterface({
    input : process.stdin,
    output : process.stdout
});

r1.question('enter the first number :',(num1)=>{
    let a = parseInt(num1);
    r1.question('enter the second number :',(num2)=>{
        let b = parseInt(num2);
        r1.question('enter the third number :',(num3)=>{
            let c = parseInt(num3);

            if(a>b){
                if(a>c){
                    console.log(a+"is greater");
                }else if(c>a){
                    console.log(c+"is greater");
                }else{
                    console.log(a+" is equal to "+c);
                }
            }else if(b>c){
                if(b>a){
                    console.log(b+" is greater");
                }else if(a>b){
                    console.log(a+" is greater");
                }else{
                    console.log(a+" is equal to "+b);
                }
            }else if(c>a){
                if(c>b){
                    console.log(c+" is greater");
                }else if(b>c){
                    console.log(b+" is greater");
                }else{
                    console.log(b+" is equal to "+c);
                }
            }else{
                console.log("all are equal");
            }
            r1.close();



        })
    })
})