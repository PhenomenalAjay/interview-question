let arr = [1,2,2,2,4];
let num=0;
let count=0;
for(let i=0;i<arr.length;i++){
    if(count==0){
        num=arr[i];
        count++;
    }else if(num==arr[i]){
        count++;
    }else{
        count--;
    }
}
console.log(num);