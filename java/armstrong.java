import java.util.Scanner;
public class Armstrong{
    public static void main(String[]args){
        Scanner obj = new Scanner(System.in);
        System.out.println("enter the number");
        int num  = obj.nextInt();
        int length = String.valueOf(num).length();
        int temp = 0;
        int rem = 0 ;
        int mem = num;

        for (int i =0;i<=length;i++){
            rem = num%10;
            temp += Math.pow(rem,length);
            num/=10;
        }
        if(mem == temp ){
            System.out.println("The given number is armstrong ");
        }else{
            System.out.println("The given number is not armstrong ");
            
        }



    }
}