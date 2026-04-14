
import java.util.Scanner;

public class PrimeNumber {

    public static void main(String[] args) {
        Scanner obj = new Scanner(System.in);
        System.out.println("enter the number");
        int num = obj.nextInt();
        boolean isPrime = false;
        for (int i = 2; i < num; i++) {
            if (num % i == 0) {
                isPrime = true;
            }
        }
        if (isPrime == true) {
            System.out.println("is not prime");
        } else {
            System.out.println("is  prime");
        }
        obj.close();
    }
}
