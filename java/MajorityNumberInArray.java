public class MajorityNumberInArray{
    public static void main(String[]args){
        int arr[] = {1,3,4,3,3};
        int num = 0;
        int count = 0;

        for(int i=0;i<arr.length;i++){
            if(count==0){
                num=arr[i];
                count++;
            }else if(num==arr[i]){
                count++;
            }else{
                count--;
            }
        }
        System.out.print(num);
    }
}