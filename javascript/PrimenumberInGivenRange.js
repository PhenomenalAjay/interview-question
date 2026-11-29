const readline = require('readline');
const r1= readline.createInterface({
	input:process.stdin,
	output:process.stdout
});
r1.question("enter the number: ",(input)=>{
		let count = parseInt(input);
		for(let i=2;i<count;i++){
			let num = i;
			isPrime = true;
			for(let j=2;j<num;j++){
				if(num%j==0){
				isPrime=false;
}
}
if(isPrime){
	console.log(num+" ");
}
}

})