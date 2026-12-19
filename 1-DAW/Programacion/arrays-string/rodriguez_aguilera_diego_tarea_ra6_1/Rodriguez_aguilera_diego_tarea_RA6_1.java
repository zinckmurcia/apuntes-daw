package rodriguez_aguilera_diego_tarea_ra6_1;

import java.util.Scanner;
import java.util.Random;

public class Rodriguez_aguilera_diego_tarea_RA6_1 {

    private static final Scanner sc = new Scanner(System.in);
    private static final Random rnd = new Random();

    public static void main(String[] args) {

        int opcion;

        do {
            System.out.println("\n================ MENÚ RA6: Arrays & String ================");
            System.out.println("1) Ejercicio 1");
            System.out.println("2) Ejercicio 2");
            System.out.println("3) Ejercicio 3");
            System.out.println("4) Ejercicio 4");
            System.out.println("5) Ejercicio 5");
            System.out.println("6) Ejercicio 6");
            System.out.println("7) Ejercicio 7");
            System.out.println("8) Ejercicio 8");
            System.out.println("0) Salir");
            System.out.print("Elige opción: ");

            opcion = Integer.parseInt(sc.nextLine());

            switch (opcion) {
                case 1 -> {
                    System.out.print("¿Cuántos números quieres generar? ");
                    int n = Integer.parseInt(sc.nextLine());
                    ejercicio1(n);
                }
                case 2 -> ejercicio2();
                case 3 -> ejercicio3();
                case 4 -> ejercicio4();
                case 5 -> ejercicio5();
                case 6 -> ejercicio6();
                case 7 -> ejercicio7();
                case 8 -> ejercicio8();
                case 0 -> System.out.println("Saliendo...");
                default -> System.out.println("Opción incorrecta.");
            }

        } while (opcion != 0);
    }

    /* ==========================================================
       EJERCICIO 1
       Enunciado:
       Generar n números aleatorios en el rango [-100..100] y guardarlos
       en un array. Calcular la media de los positivos, la media de los 
       negativos y contar cuántos ceros hay. Mostrar los resultados.
       ========================================================== */
    private static void ejercicio1(int n) {

        int[] datos = new int[n];
        int sumaPos = 0, contPos = 0;
        int sumaNeg = 0, contNeg = 0;
        int ceros = 0;

        for (int i = 0; i < n; i++) {
            datos[i] = rnd.nextInt(201) - 100;

            if (datos[i] > 0) {
                sumaPos += datos[i];
                contPos++;
            } else if (datos[i] < 0) {
                sumaNeg += datos[i];
                contNeg++;
            } else {
                ceros++;
            }
        }
        System.out.println("suma positivos: "+sumaPos);
        System.out.println("suma negativos: "+sumaNeg);
        
        double mediaPos = (contPos > 0) ? (double) sumaPos / contPos : 0;
        double mediaNeg = (contNeg > 0) ? (double) sumaNeg / contNeg : 0;

        System.out.println("Media positivos: " + mediaPos);
        System.out.println("Media negativos: " + mediaNeg);
        System.out.println("Ceros: " + ceros);
    }

    /* ==========================================================
       EJERCICIO 2
       Enunciado:
       Leer un array de enteros ORDENADO crecientemente y después 
       un valor entero. El método debe devolver la posición donde 
       se encuentra ese valor, o -1 si no está. Sin usar Arrays.
       ========================================================== */
    private static void ejercicio2() {

        System.out.print("Tamaño del array: ");
        int n = Integer.parseInt(sc.nextLine());

        int[] a = new int[n];

        System.out.println("Introduce " + n + " números enteros ORDENADOS:");
        for (int i = 0; i < n; i++) {
            a[i] = Integer.parseInt(sc.nextLine());
        }

        System.out.print("Valor a buscar: ");
        int valor = Integer.parseInt(sc.nextLine());

        int izq = 0, der = n - 1;
        int pos = -1;

        while (izq <= der) {
            int mid = (izq + der) / 2;

            if (a[mid] == valor) {
                pos = mid;
                break;
            } else if (a[mid] < valor) {
                izq = mid + 1;
            } else {
                der = mid - 1;
            }
        }

        System.out.println("Posición: " + pos);
    }

    /* ==========================================================
       EJERCICIO 3
       Enunciado:
       Crear un array bidimensional 10x10 con números aleatorios 
       y mostrar la suma de cada fila y de cada columna.
       ========================================================== */
    private static void ejercicio3() {

        int[][] m = new int[10][10];

        for (int i = 0; i < 10; i++) {
            for (int j = 0; j < 10; j++) {
                m[i][j] = rnd.nextInt(10);
            }
        }

        System.out.println("SUMA DE FILAS:");
        for (int i = 0; i < 10; i++) {
            int sumaFila = 0;
            for (int j = 0; j < 10; j++) {
                sumaFila += m[i][j];
            }
            System.out.println("Fila " + i + ": " + sumaFila);
        }

        System.out.println("\nSUMA DE COLUMNAS:");
        for (int j = 0; j < 10; j++) {
            int sumaCol = 0;
            for (int i = 0; i < 10; i++) {
                sumaCol += m[i][j];
            }
            System.out.println("Columna " + j + ": " + sumaCol);
        }
    }

    /* ==========================================================
       EJERCICIO 4
       Enunciado:
       Gestionar una competición de salto de longitud con 10 atletas.
       - Array unidimensional con los nombres
       - Array bidimensional 10x3 con marcas reales
       Mostrar todas las marcas y la mejor marca de toda la competición.
       ========================================================== */
    private static void ejercicio4() {

        String[] nombres = new String[10];
        double[][] marcas = new double[10][3];

        for (int i = 0; i < 10; i++) {
            System.out.print("Nombre atleta " + (i + 1) + ": ");
            nombres[i] = sc.nextLine();
        }

        for (int i = 0; i < 10; i++) {
            System.out.println("Introduce 3 marcas para " + nombres[i] + ":");
            for (int j = 0; j < 3; j++) {
                marcas[i][j] = Double.parseDouble(sc.nextLine());
            }
        }

        double mejor = marcas[0][0];
        String mejorNombre = nombres[0];

        for (int i = 0; i < 10; i++) {
            for (int j = 0; j < 3; j++) {
                if (marcas[i][j] > mejor) {
                    mejor = marcas[i][j];
                    mejorNombre = nombres[i];
                }
            }
        }

        System.out.println("Mejor marca: " + mejor + " de " + mejorNombre);
    }

    /* ==========================================================
       EJERCICIO 5
       Enunciado:
       Leer un texto y guardar en un array las posiciones donde 
       aparece la letra 'T' o 't'. Mostrar esas posiciones.
       ========================================================== */
    private static void ejercicio5() {

        System.out.print("Texto: ");
        String txt = sc.nextLine();

        int cont = 0;

        for (int i = 0; i < txt.length(); i++) {
            char c = txt.charAt(i);
            if (c == 'T' || c == 't') cont++;
        }

        int[] pos = new int[cont];
        int k = 0;

        for (int i = 0; i < txt.length(); i++) {
            char c = txt.charAt(i);
            if (c == 'T' || c == 't') pos[k++] = i;
        }

        System.out.print("Posiciones: ");
        for (int p : pos) System.out.print(p + " ");
        System.out.println();
    }

    /* ==========================================================
       EJERCICIO 6
       Enunciado:
       Leer un texto y sumar todos los caracteres que sean dígitos.
       Ejemplo: ABC12m4XYZ → 7
       ========================================================== */
    private static void ejercicio6() {

        System.out.print("Texto: ");
        String s = sc.nextLine();

        int suma = 0;

        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (Character.isDigit(c)) suma += (c - '0');
        }

        System.out.println("Suma de dígitos: " + suma);
    }

    /* ==========================================================
       EJERCICIO 7
       Enunciado:
       Leer un texto y devolverlo invertido.
       Ejemplo: Hola → aloH
       ========================================================== */
    private static void ejercicio7() {

        System.out.print("Texto: ");
        String s = sc.nextLine();

        String invertida = "";

        for (int i = s.length() - 1; i >= 0; i--) {
            invertida += s.charAt(i);
        }

        System.out.println("Invertida: " + invertida);
    }

    /* ==========================================================
       EJERCICIO 8
       Enunciado:
       Leer un texto y comprobar si es palíndromo.
       (Se lee igual hacia adelante que hacia atrás)
       Ejemplos: 1221, “A cavar a Caravaca”
       ========================================================== */
    private static void ejercicio8() {

        System.out.print("Texto: ");
        String s = sc.nextLine();

        String invertida = "";

        for (int i = s.length() - 1; i >= 0; i--) {
            invertida += s.charAt(i);
        }

        if (s.equals(invertida))
            System.out.println("Es palíndromo");
        else
            System.out.println("NO es palíndromo");
    }

}
