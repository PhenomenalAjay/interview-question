import java.util.Scanner;
public class FibonacciSeries{
    public static void main(String[] args) {
        Scanner obj = new Scanner(System.in);
        System.out.println("enter the range:");
        int num = obj.nextInt();
        int a = 0;
         int b= 0;
          int c =1 ;
          for (int i=1;i<=num;i++){
            System.out.println(b+" ");
            a = b+c ;
                b =c;
                c = a;

          
    }}
}