public class ThreadExample {
    static class MsgThread extends Thread {
        private final String msg;
        MsgThread(String msg) { this.msg = msg; }
        public void run() { for (int i=0;i<5;i++) System.out.println(msg + " " + i); }
    }
    public static void main(String[] args) {
        Thread t1 = new MsgThread("Thread-A");
        Thread t2 = new MsgThread("Thread-B");
        t1.start(); t2.start();
    }
}
