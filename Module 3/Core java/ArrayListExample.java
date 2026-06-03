import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class ArrayListExample {
    public static void main(String[] args) {
        List<String> names = new ArrayList<>();
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter names (empty line to stop):");
        while (true) {
            String s = sc.nextLine();
            if (s.isEmpty()) break;
            names.add(s);
        }
        System.out.println("Names: " + names);
        sc.close();
    }
}
