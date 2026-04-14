import java.util.Scanner;
public class CountVowelsInGivenString {
    public static void main(String[]args){
        Scanner obj = new Scanner(System.in);
        System.out.println("enter the word");
        String ch = obj.next();
        char vowels[] = {'a','e','i','o','u'};
        char word[] = ch.toCharArray();
        int count = 0;

        for(int i =0;i<ch.length();i++){
            if(
                word[i]==vowels[0]||
                word[i]==vowels[1]||
                word[i]==vowels[2]||
                word[i]==vowels[3]||
                word[i]==vowels[4]
            ){
                count++;
            }
        }
        System.out.println("The number of vowels in the given string is "+count);

    }
}