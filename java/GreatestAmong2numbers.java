import java.util.Scanner;
public class GreatestAmong2numbers{
    public static void main(String[]args){
        Scanner obj = new Scanner(System.in);
        System.out.println("enter first number :");
        int a = obj.nextInt();
        System.out.println("enter the second number :");
        int b = obj.nextInt();

        if(a==b){
            System.out.println(a+" is equal to "+b);
        }else if(a>b){
            System.out.println(a+" is Greater");
        }else if(a<b){
            System.out.println(b+" is Greater");
        }else{
            System.out.println("enter valid number");
        }
        obj.close();
    }
}