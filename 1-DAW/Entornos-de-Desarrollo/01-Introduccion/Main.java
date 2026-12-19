import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        System.out.println("Hola Mundo");

        String versionJava = System.getProperty("java.version");
        System.out.println("Versión de Java en ejecución: " + versionJava);

        System.out.print("Escribe tu nombre completo: ");
        Scanner sc = new Scanner(System.in);
        String nombreCompleto = sc.nextLine();

        System.out.println("Tu nombre es: " + nombreCompleto);
    }
}
