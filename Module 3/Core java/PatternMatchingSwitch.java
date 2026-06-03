public class PatternMatchingSwitch {
    public static void respond(Object o) {
        switch (o) {
            case Integer i -> System.out.println("Integer: " + i);
            case String s -> System.out.println("String: " + s);
            case Double d -> System.out.println("Double: " + d);
            default -> System.out.println("Other type");
        }
    }
    public static void main(String[] args) {
        respond(5);
        respond("hello");
        respond(3.14);
    }
}
