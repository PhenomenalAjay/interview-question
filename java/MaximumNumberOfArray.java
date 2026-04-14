public class MaximumNumberOfArray{
    public static void main(String[] args) {
        int arr[] = {12,2,4,45,56};
        int temp = 0;

        for(int i = 0 ; i<arr.length;i++){
            if(arr[i]>temp){
                temp = arr[i];
            }
        }
    System.out.println("maximum values is :"+temp);
    
    }
}