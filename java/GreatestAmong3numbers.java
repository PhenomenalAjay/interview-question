import java.util.Scanner;
public class GreatestAmong3numbers{
    public static void main(String[]args){
        Scanner obj = new Scanner(System.in);
        System.out.println("enter first number :");
        int a  = obj.nextInt();
        System.out.println("enter second number :");

        int b  = obj.nextInt();
        System.out.println("enter third number :");
        int c  = obj.nextInt();
    
        if(a>b){
            if(a>c){
                System.out.println("a is greater");
            }else if(c>a){
                System.out.println("c is greater");
            }else{
                System.out.println("a is equal to c");
            }
        }else if(b>c){
            if(b>a){
                System.out.println("b is greater");
            }else if(a>b){
                System.out.println("a is greater");
            }else{
                System.out.println("a is equal to b");
            }
        }else if(c>a){
            if(c>b){
                System.out.println("c is greater");
            }else if(b>c){
                System.out.println("b is greater");
            }else{
                System.out.println("b is equal to c ");
            }
        }else{
            System.out.println("all are equal");
        }

    }
}