import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class LambdaSort {
    public static void main(String[] args) {
        List<String> list = new ArrayList<>();
        list.add("Charlie"); list.add("Alice"); list.add("Bob");
        Collections.sort(list, (a,b) -> a.compareTo(b));
        System.out.println(list);
    }
}
