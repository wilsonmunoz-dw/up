<?php

$servidor = "localhost";
$usuario = "root";
$password = "";
$base_datos = "friends";

$conexion = mysqli_connect($servidor, $usuario, $password, $base_datos);

if (!$conexion) {
    die("Error de conexión");
}

mysqli_set_charset($conexion, "utf8");