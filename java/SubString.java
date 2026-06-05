import java.util.*;
public class SubString{
    public static void main(String[] args) {
        //str = 'Hello World' => str.substring(0,5) => Hello
        Scanner obj = new Scanner(System.in);   
        System.out.println("Enter the string ");
        String str = obj.next();
        System.out.println("Enter the starting index ");
        int start = obj.nextInt();
        System.out.println("Enter the ending index ");
        int end = obj.nextInt();
        System.out.println(str.substring(start ,end));
        obj.close();
    
    }
}