import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.*;

public class ExecutorServiceCallableExample {
    public static void main(String[] args) throws Exception {
        ExecutorService ex = Executors.newFixedThreadPool(4);
        List<Callable<Integer>> tasks = new ArrayList<>();
        for (int i=0;i<5;i++) { int v=i; tasks.add(() -> v * v); }
        List<Future<Integer>> results = ex.invokeAll(tasks);
        for (Future<Integer> f : results) System.out.println(f.get());
        ex.shutdown();
    }
}
