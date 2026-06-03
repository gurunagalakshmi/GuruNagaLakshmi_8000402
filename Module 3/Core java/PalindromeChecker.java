import java.util.Scanner;

public class PalindromeChecker {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a string: ");
        String s = sc.nextLine();
        String t = s.replaceAll("[^A-Za-z0-9]","").toLowerCase();
        String rev = new StringBuilder(t).reverse().toString();
        System.out.println(rev.equals(t) ? "Palindrome" : "Not a palindrome");
        sc.close();
    }
}
