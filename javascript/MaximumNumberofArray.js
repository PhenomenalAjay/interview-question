let arr = [1,24,4,5,6,66];
let temp = 0;
for(let i =0;i<arr.length;i++){
    if(arr[i]>temp){
        temp = arr[i];
    }
}
console.log("meximum value is :"+temp);