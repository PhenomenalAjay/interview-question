import java.util.Scanner;
public class Factorials{
    public static void main(String[] args) {
        Scanner obj = new Scanner(System.in);
        System.out.println("enter the number");
        int num = obj.nextInt();
        int temp = 1;
        for (int i =1 ; i<=num;i++){
            if(num==0){
                System.out.println("The number should not be zero");
            }else if(num>0){
                temp = temp * i;
            }
        }
        System.out.println("The factorial of " + num + " is " + temp);
    }}
