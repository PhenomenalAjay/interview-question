import java.util.Scanner;
public class calculator{
    public static void main(String[]args){
        Scanner obj = new Scanner(System.in);
        System.out.println("enter the number 1");
        int num1 = obj.nextInt();
        System.out.println("enter the number 2");
        int num2 = obj.nextInt();
        System.out.println("select the operator + - * / %");
        String operator = obj.next();
        char op = operator.charAt(0);
        
        if(op=='+') {
            int add = num1+num2;
            System.out.println(num1+"+"+num2+"="+add);
        }
        else if(op=='-'){
            int sub = num1-num2;
            System.out.println(num1+"-"+num2+"="+sub);
        }
        else if(op=='*'){
            int mul = num1*num2;
            System.out.println(num1+"*"+num2+"="+mul);
        }
        else if(op=='/'){
            if (num2 == 0) {
                System.out.println("Error: Division by zero!");
                return;
            }
            int div = num1/num2;
            System.out.println(num1+"/"+num2+"="+div);
        }
        else if(op=='%') {
            int mod = num1%num2;
            System.out.println(num1+"%"+num2+"="+mod);
        }
        else {
            System.out.println("Enter the correct operator");
        }


    }
}
