import java.util.Scanner;
public class Palindrome {
    public static void main(String[]agrs){
     Scanner obj = new Scanner(System.in);
     System.out.println("enter the number");
     int num = obj.nextInt();
     int rem = 0;
     int temp = 0;
     int mem = num;

     while(num>0){
        rem = num%10;
        temp = temp*10 + rem;
        num/=10;
     }
    if(mem==temp){
        System.out.println("is palindrome");
    }else{
        System.out.println("is not palindrome");
    }
    obj.close();
    }
}