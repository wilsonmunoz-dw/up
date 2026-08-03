-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 01-06-2026 a las 07:30:06
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `friends`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `calificaciones`
--

CREATE TABLE `calificaciones` (
  `id` int(11) NOT NULL,
  `usuario_id` int(11) NOT NULL,
  `comentario_id` int(11) NOT NULL,
  `puntuacion` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `calificaciones`
--

INSERT INTO `calificaciones` (`id`, `usuario_id`, `comentario_id`, `puntuacion`) VALUES
(15, 1, 7, 4),
(18, 1, 9, 3);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `comentarios`
--

CREATE TABLE `comentarios` (
  `id` int(11) NOT NULL,
  `usuario_id` int(11) NOT NULL,
  `comentario` text NOT NULL,
  `likes` int(11) DEFAULT 0,
  `fecha` timestamp NOT NULL DEFAULT current_timestamp(),
  `estrellas` int(11) NOT NULL DEFAULT 5
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `comentarios`
--

INSERT INTO `comentarios` (`id`, `usuario_id`, `comentario`, `likes`, `fecha`, `estrellas`) VALUES
(7, 1, 'holaa', 0, '2026-05-25 03:39:17', 5),
(8, 1, 'hola', 1, '2026-05-26 00:25:27', 5),
(9, 1, 'hollaa', 0, '2026-05-26 15:36:57', 5),
(10, 1, 'Friends es mi cable a tierra. La veo mil veces y siempre me hace bien.', 0, '2026-06-01 05:29:46', 5);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `comentarios_likes`
--

CREATE TABLE `comentarios_likes` (
  `id` int(11) NOT NULL,
  `usuario_id` int(11) NOT NULL,
  `comentario_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `comentarios_likes`
--

INSERT INTO `comentarios_likes` (`id`, `usuario_id`, `comentario_id`) VALUES
(72, 1, 8);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `newsletter`
--

CREATE TABLE `newsletter` (
  `id` int(11) NOT NULL,
  `email` varchar(150) NOT NULL,
  `fecha` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `newsletter`
--

INSERT INTO `newsletter` (`id`, `email`, `fecha`) VALUES
(1, 'carmela@gmail.com', '2026-05-25 03:15:14');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `personajes`
--

CREATE TABLE `personajes` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `rol` varchar(100) NOT NULL,
  `descripcion` text NOT NULL,
  `imagen` varchar(255) NOT NULL,
  `icono` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `personajes`
--

INSERT INTO `personajes` (`id`, `nombre`, `rol`, `descripcion`, `imagen`, `icono`) VALUES
(1, 'Rachel Green', 'La fashionista', 'Rachel Green es uno de los personajes principales de la serie Friends. Comienza como una joven dependiente económicamente de su familia, pero a lo largo de la serie evoluciona hasta convertirse en una mujer independiente que desarrolla una exitosa carrera en el mundo de la moda. Su personalidad combina sensibilidad, humor y determinación, siendo una figura central en las dinámicas del grupo.', 'rachel-green.jpg', 'cartera-personaje.png'),
(2, 'Monica Geller', 'La organizada y chef', 'Monica Geller es uno de los personajes centrales de Friends, conocida por su personalidad competitiva, organizada y perfeccionista. Se desempeña como chef y es el punto de encuentro del grupo, ya que gran parte de la serie transcurre en su departamento. A lo largo de la historia, evoluciona en lo personal y afectivo, destacándose su relación con Chandler.', 'monica-geller.jpg', 'gorro-personaje.png'),
(3, 'Phoebe Buffay', 'La artista', 'Phoebe Buffay es uno de los personajes principales de Friends, reconocida por su personalidad excéntrica, libre y profundamente sensible. Se destaca por su amor por la música, componiendo canciones originales con un estilo muy particular. Su mirada única de la vida, su humor inesperado y su nobleza la convierten en una figura entrañable dentro del grupo.', 'phoebe-buffay.jpg', 'guitarra-personaje.png'),
(4, 'Ross Geller', 'El paleontólogo', 'Ross Geller es uno de los personajes principales de Friends, reconocido por su personalidad intelectual y algo torpe en lo social. Trabaja como paleontólogo y luego como profesor universitario, mostrando una gran pasión por los dinosaurios. A lo largo de la serie, su vida amorosa, especialmente su relación con Rachel, se convierte en uno de los ejes centrales de la historia.', 'ross-geller.jpg', 'huellas-personaje.png'),
(5, 'Joey Tribbiani', 'El actor', 'Joey Tribbiani es uno de los personajes más carismáticos de Friends, conocido por su personalidad despreocupada y su gran pasión por la actuación. A lo largo de la serie, persigue su sueño de convertirse en actor, participando en diferentes proyectos, siendo el más destacado su papel en una telenovela. Su carácter divertido, leal y espontáneo lo convierte en una pieza fundamental dentro del grupo.', 'joey-tribbiani.jpg', 'pizza-personaje.png'),
(6, 'Chandler Bing', 'El sarcástico', 'Chandler Bing es uno de los personajes más queridos de Friends, reconocido por su humor sarcástico, sus comentarios ingeniosos y su personalidad insegura pero entrañable. A lo largo de la serie evoluciona emocionalmente, construyendo una sólida relación con Monica y consolidándose como una figura clave dentro del grupo gracias a su lealtad y sensibilidad.', 'chandler-bing.jpg', 'pato-personaje.png');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL,
  `nombre` varchar(50) NOT NULL,
  `apellido` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `fecha_registro` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id`, `nombre`, `apellido`, `email`, `password`, `fecha_registro`) VALUES
(1, 'Carmela', 'Blanco', 'carmela@gmail.com', '$2y$10$iRZLgryTEy4k9K7t.BJXY.HGJYYjni29d7QK3MvHqhGlxsZ2TUJ2e', '2026-04-27 06:00:06');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `calificaciones`
--
ALTER TABLE `calificaciones`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `usuario_id` (`usuario_id`,`comentario_id`),
  ADD KEY `comentario_id` (`comentario_id`);

--
-- Indices de la tabla `comentarios`
--
ALTER TABLE `comentarios`
  ADD PRIMARY KEY (`id`),
  ADD KEY `usuario_id` (`usuario_id`);

--
-- Indices de la tabla `comentarios_likes`
--
ALTER TABLE `comentarios_likes`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `usuario_id` (`usuario_id`,`comentario_id`),
  ADD KEY `comentario_id` (`comentario_id`);

--
-- Indices de la tabla `newsletter`
--
ALTER TABLE `newsletter`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indices de la tabla `personajes`
--
ALTER TABLE `personajes`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `calificaciones`
--
ALTER TABLE `calificaciones`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=22;

--
-- AUTO_INCREMENT de la tabla `comentarios`
--
ALTER TABLE `comentarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT de la tabla `comentarios_likes`
--
ALTER TABLE `comentarios_likes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=73;

--
-- AUTO_INCREMENT de la tabla `newsletter`
--
ALTER TABLE `newsletter`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT de la tabla `personajes`
--
ALTER TABLE `personajes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `calificaciones`
--
ALTER TABLE `calificaciones`
  ADD CONSTRAINT `calificaciones_ibfk_1` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `calificaciones_ibfk_2` FOREIGN KEY (`comentario_id`) REFERENCES `comentarios` (`id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `comentarios`
--
ALTER TABLE `comentarios`
  ADD CONSTRAINT `comentarios_ibfk_1` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `comentarios_likes`
--
ALTER TABLE `comentarios_likes`
  ADD CONSTRAINT `comentarios_likes_ibfk_1` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `comentarios_likes_ibfk_2` FOREIGN KEY (`comentario_id`) REFERENCES `comentarios` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
