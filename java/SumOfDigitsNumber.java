import java.util.Scanner;
public class SumOfDigitsNumber{
    public static void main(String[] args) {
        Scanner obj = new Scanner(System.in);
        int num = obj.nextInt();
        int length = String.valueOf(num).length();
        int rem = 0 ;
        int temp = 0;
        for(int i = 0 ; i<=length;i++){
            rem = num%10;
            temp += rem;
            num/=10;
        }
        System.out.println(temp);

    }}
