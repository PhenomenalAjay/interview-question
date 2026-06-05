public class GreaterWordsInString {
    public static void main (String[]args){
    String myString = "hello java";
       String[] words = myString.split(" ");
      //compare first and second word and print the one which is greater
        if(words.length >=2){
            if(words[0].length()>words[1].length()){
                System.out.println(words[0]+" is greater than "+words[1]);
            }else{
                System.out.println(words[1]+"is greater than "+words[0]);
            }
        }
    }
}
