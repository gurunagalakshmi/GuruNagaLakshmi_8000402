import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;

public class HashMapExample {
    public static void main(String[] args) {
        Map<Integer,String> m = new HashMap<>();
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter entries (id name). Enter empty name to stop.");
        while (true) {
            System.out.print("ID: ");
            int id = sc.nextInt();
            sc.nextLine();
            System.out.print("Name: ");
            String name = sc.nextLine();
            if (name.isEmpty()) break;
            m.put(id, name);
        }
        System.out.print("Lookup ID: ");
        int q = sc.nextInt();
        System.out.println("Name: " + m.get(q));
        sc.close();
    }
}
