import java.util.Scanner;
public class PerfectNumber {
    public static void main(String[] args) {
        Scanner obj = new Scanner(System.in);    
        int num  = obj.nextInt();
        int temp = 0;
        for(int i =1 ; i<=num ; i++){
            if(num%i==0){
              
                temp = temp +i;
            }}
            if(num==temp){
                System.out.println("is perfect number");
            }
        
    }

}