<?php
// Versión completada a partir del fragmento de clase, que solo iniciaba las variables.
$anterior = 0;
$actual = 1;
$serie = [];

for ($i = 0; $i < 10; $i++) {
    $serie[] = $anterior;
    [$anterior, $actual] = [$actual, $anterior + $actual];
}
?>
<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>Sucesión de Fibonacci</title>
</head>
<body>
  <h1>Los diez primeros términos de Fibonacci</h1>
  <ol>
    <?php foreach ($serie as $numero): ?>
      <li><?= $numero ?></li>
    <?php endforeach; ?>
  </ol>
</body>
</html>
