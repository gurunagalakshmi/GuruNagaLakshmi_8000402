public class VirtualThreadsExample {
    public static void main(String[] args) throws InterruptedException {
        Runnable r = () -> System.out.println("Hello from thread: " + Thread.currentThread());
        Thread t = Thread.startVirtualThread(r);
        t.join();
    }
}
