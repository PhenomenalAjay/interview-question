
import java.util.Scanner;
public class RemoveDuplicateValueFromString {
public static void main(String[] args){
		Scanner obj = new Scanner(System.in);
		System.out.println("Enter String");
		String name = obj.next();
		
		StringBuilder obj1 = new StringBuilder(name);
		int length = obj1.length();
		for(int i=0;i<length;i++){
			for(int j=i+1;j<length;j++){
				char c1 = obj1.charAt(i);
				char c2 = obj1.charAt(j);
				if(c1==c2){
					obj1.deleteCharAt(i);
					i =0;
					j=0;
					length = length-1;
				}
		}
	}
	System.out.println(obj1); 
}
}