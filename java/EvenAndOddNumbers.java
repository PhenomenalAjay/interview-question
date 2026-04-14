import java.util.Scanner;
public class EvenAndOddNumbers {
    public static void main(String[]args){
        Scanner obj = new Scanner(System.in);
        System.out.println("enter the number");
        int num = obj.nextInt();
        
        if(num%2==0){
            System.out.println("is even");
        }else{
            System.out.println("is odd");
        }

    }
}