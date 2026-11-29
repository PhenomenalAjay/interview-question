import java.util.Scanner;
public class PrimeNumberInGivenRange {
    public static void main(String[]args){
        Scanner obj = new Scanner(System.in);
        Scanner obj = new Scanner(System.in);
        System.out.println("enter the number: ");
	int count = obj.nextInt();
	for(int i=2;i<count;i++){
		int num = i;
		boolean isPrime = true;
		for(int j=2;j<num;j++){
			if(num%j==0){
			isPrime=false;
}
}
if(isPrime){
	System.out.print(num+" ");
}
}
}
}