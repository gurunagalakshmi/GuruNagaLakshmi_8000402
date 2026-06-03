import java.lang.reflect.Method;

public class ReflectionExample {
    public static void main(String[] args) throws Exception {
        Class<?> cls = Class.forName("JavapDemo");
        Method m = cls.getMethod("greet");
        m.invoke(cls.getDeclaredConstructor().newInstance());
    }
}
