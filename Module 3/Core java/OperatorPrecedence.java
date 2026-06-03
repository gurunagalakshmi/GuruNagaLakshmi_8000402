public class OperatorPrecedence {
    public static void main(String[] args) {
        int result = 10 + 5 * 2; // multiplication before addition
        System.out.println("10 + 5 * 2 = " + result);
        int a = (10 + 5) * 2; // parentheses change order
        System.out.println("(10 + 5) * 2 = " + a);
    }
}
