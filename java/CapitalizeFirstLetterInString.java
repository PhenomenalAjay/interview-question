public class CapitalizeFirstLetterInString {
    public static void main(String[] args) {
      String myString = "hello java";
       String[] words = myString.split(" ");
       //capatilize first letter of each word
       if(words.length>=2){
            String word1 = words[0].substring(0,1).toUpperCase() + words[0].substring(1);
            String word2 = words[1].substring(0,1).toUpperCase() + words[1].substring(1);
            
            System.out.println(word1+" "+word2);
      }
}}