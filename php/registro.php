<?php

include("conexion.php");

$nombre = trim($_POST["nombre"]);
$apellido = trim($_POST["apellido"]);
$email = trim($_POST["email"]);
$password = trim($_POST["password"]);

if (
    empty($nombre) ||
    empty($apellido) ||
    empty($email) ||
    empty($password)
) {
    header("Location: ../registro.html");
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    header("Location: ../registro.html");
    exit;
}

$nombre = mysqli_real_escape_string($conexion, $nombre);
$apellido = mysqli_real_escape_string($conexion, $apellido);
$email = mysqli_real_escape_string($conexion, $email);

$queryVerificar = "SELECT id FROM usuarios WHERE email = '$email'";
$resultado = mysqli_query($conexion, $queryVerificar);

if (mysqli_num_rows($resultado) > 0) {
    header("Location: ../registro.html");
    exit;
}

$passwordHash = password_hash($password, PASSWORD_DEFAULT);

$query = "INSERT INTO usuarios(nombre, apellido, email, password)
VALUES('$nombre', '$apellido', '$email', '$passwordHash')";

$ejecutar = mysqli_query($conexion, $query);

mysqli_close($conexion);

if ($ejecutar) {
    header("Location: ../index.html");
    exit;
}

header("Location: ../registro.html");
exit;