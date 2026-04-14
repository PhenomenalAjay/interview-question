import java.util.Scanner;
public class CountEvenAndOddNumberInGivenRange {
    public static void main(String[]args){
        Scanner obj = new Scanner(System.in);
        int num = obj.nextInt();
        int evenCount = 0;
        int OddCount = 0;
        for (int i=1;i<=num;i++){
            if(i%2==0){
                evenCount ++;
            }else{
                OddCount ++;
            }
        }
        System.out.println("Even count is "+evenCount);
        System.out.println("Odd count is "+OddCount);
    }}