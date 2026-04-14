let arr = [23, 5, 6, 71, 13, 71];

let length = arr.length;

for(let i =0;i<length;i++){
    for(j=i+1;j<length;j++){
        if(arr[i]==arr[j]){
            for(k=j;k<length;k++){
                arr[k]=arr[k+1];
            }
            length--;
            j--;
        }
    }
}
console.log("Array after removing duplicates: ");
for(let i =0;i<length;i++){
    console.log(arr[i]+" ");
}
