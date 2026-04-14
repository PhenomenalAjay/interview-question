import java.util.Scanner;
public class ReverseNumber{
    public static void main(String[] args) {
        Scanner obj = new Scanner(System.in);
        System.out.println("enter the number");
        int num = obj.nextInt();  
        int rem = 0;
        int temp = 0;
        while(num>0){
            rem = num%10;
            temp = temp*10+rem;
            num/=10;
        } 
        System.out.println(temp);
    }
}