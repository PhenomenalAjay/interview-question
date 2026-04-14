import java.util.Scanner;
public class SumOfNaturalNumber{
    public static void main(String[]args){
        Scanner obj = new Scanner(System.in);
        System.out.println("enter the number");
        int num = obj.nextInt();
        int temp = 0;
        for ( int i = 1 ; i<= num; i++){
            temp = temp + i;
        }
        System.out.println(temp);
        obj.close();
    }
}