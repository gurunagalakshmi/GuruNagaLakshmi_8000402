import java.util.Scanner;

public class ArraySumAverage {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Number of elements: ");
        int n = sc.nextInt();
        int[] arr = new int[n];
        int sum = 0;
        for (int i = 0; i < n; i++) {
            System.out.print("Element " + (i+1) + ": ");
            arr[i] = sc.nextInt();
            sum += arr[i];
        }
        double avg = n > 0 ? (double) sum / n : 0;
        System.out.println("Sum = " + sum + ", Average = " + avg);
        sc.close();
    }
}
