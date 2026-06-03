public class TypeCastingExample {
    public static void main(String[] args) {
        double dbl = 9.78;
        int castToInt = (int) dbl;
        System.out.println("double " + dbl + " cast to int: " + castToInt);
        int i = 7;
        double castToDouble = (double) i;
        System.out.println("int " + i + " cast to double: " + castToDouble);
    }
}
