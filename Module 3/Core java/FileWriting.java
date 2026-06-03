import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Scanner;

public class FileWriting {
    public static void main(String[] args) throws IOException {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter text to write: ");
        String s = sc.nextLine();
        Files.write(Paths.get("output.txt"), s.getBytes());
        System.out.println("Written to output.txt");
        sc.close();
    }
}
