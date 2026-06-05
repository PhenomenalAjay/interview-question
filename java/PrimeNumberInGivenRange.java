import java.util.Scanner;
public class PrimeNumberInGivenRange {
    public static void main(String[]args){
        Scanner obj = new Scanner(System.in);
        System.out.println("enter num1");
        int num1 = obj.nextInt();
        System.out.println("enter num2");
        int num2 = obj.nextInt();

        for(int i=num1;i<=num2;i++){
            if(i%2!=0){
                System.out.print(i + " ");
            }else{
                continue;
            }

        }
        obj.close();
}
}