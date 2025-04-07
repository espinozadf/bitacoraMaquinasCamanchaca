-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 07-04-2025 a las 18:30:46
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
-- Base de datos: `machineslog`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `barco`
--

CREATE TABLE `barco` (
  `id_barco` bigint(20) UNSIGNED NOT NULL,
  `nombre` varchar(255) NOT NULL,
  `active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `barco`
--

INSERT INTO `barco` (`id_barco`, `nombre`, `active`, `created_at`, `updated_at`) VALUES
(1, 'Emilia', 1, '2025-04-01 02:33:45', '2025-04-01 02:33:45'),
(2, 'Collen', 1, '2025-04-01 02:33:45', '2025-04-01 02:33:45'),
(3, 'Claudia Alejandra', 1, '2025-04-01 02:33:45', '2025-04-01 02:33:45'),
(4, 'Albimer', 1, '2025-04-01 02:33:45', '2025-04-01 02:33:45'),
(5, 'Atacama IV', 1, '2025-04-01 02:33:45', '2025-04-01 02:33:45'),
(6, 'Duqueco', 1, '2025-04-01 02:33:45', '2025-04-01 02:33:45'),
(7, 'Licanten', 1, '2025-04-01 02:33:45', '2025-04-01 02:33:45'),
(8, 'Costa Grande 1', 1, '2025-04-01 02:33:45', '2025-04-01 02:33:45'),
(9, 'Loa 7', 1, '2025-04-01 02:33:45', '2025-04-01 02:33:45'),
(10, 'Loa 2', 0, '2025-04-01 02:33:45', '2025-04-07 14:06:19'),
(11, 'Loa 1', 0, '2025-04-01 02:33:45', '2025-04-07 14:06:28');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) NOT NULL,
  `value` mediumtext NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) NOT NULL,
  `owner` varchar(255) NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `horometro`
--

CREATE TABLE `horometro` (
  `id_horometro` bigint(20) UNSIGNED NOT NULL,
  `id_bitacora` bigint(20) UNSIGNED NOT NULL,
  `id_barco` bigint(20) UNSIGNED NOT NULL,
  `iniMP` int(11) DEFAULT NULL,
  `iniCM` int(11) DEFAULT NULL,
  `iniGen1` int(11) DEFAULT NULL,
  `iniGen2` int(11) DEFAULT NULL,
  `iniGen3` int(11) DEFAULT NULL,
  `iniCom1` int(11) DEFAULT NULL,
  `iniCom2` int(11) DEFAULT NULL,
  `iniBom1` int(11) DEFAULT NULL,
  `iniBom2` int(11) DEFAULT NULL,
  `iniRSW` int(11) DEFAULT NULL,
  `finMP` int(11) DEFAULT NULL,
  `finCM` int(11) DEFAULT NULL,
  `finGen1` int(11) DEFAULT NULL,
  `finGen2` int(11) DEFAULT NULL,
  `finGen3` int(11) DEFAULT NULL,
  `finCom1` int(11) DEFAULT NULL,
  `finCom2` int(11) DEFAULT NULL,
  `finBom1` int(11) DEFAULT NULL,
  `finBom2` int(11) DEFAULT NULL,
  `finRSW` int(11) DEFAULT NULL,
  `diffMP` int(11) DEFAULT NULL,
  `diffCM` int(11) DEFAULT NULL,
  `diffGen1` int(11) DEFAULT NULL,
  `diffGen2` int(11) DEFAULT NULL,
  `diffGen3` int(11) DEFAULT NULL,
  `diffCom1` int(11) DEFAULT NULL,
  `diffCom2` int(11) DEFAULT NULL,
  `diffBom1` int(11) DEFAULT NULL,
  `diffBom2` int(11) DEFAULT NULL,
  `diffRSW` int(11) DEFAULT NULL,
  `aceaccMP` int(11) DEFAULT NULL,
  `aceaccCM` int(11) DEFAULT NULL,
  `aceaccGen1` int(11) DEFAULT NULL,
  `aceaccGen2` int(11) DEFAULT NULL,
  `aceaccGen3` int(11) DEFAULT NULL,
  `aceaccCom1` int(11) DEFAULT NULL,
  `aceaccCom2` int(11) DEFAULT NULL,
  `aceaccBom1` int(11) DEFAULT NULL,
  `aceaccBom2` int(11) DEFAULT NULL,
  `aceaccRSW` int(11) DEFAULT NULL,
  `filaccMP` int(11) DEFAULT NULL,
  `filaccCM` int(11) DEFAULT NULL,
  `filaccGen1` int(11) DEFAULT NULL,
  `filaccGen2` int(11) DEFAULT NULL,
  `filaccGen3` int(11) DEFAULT NULL,
  `filaccCom1` int(11) DEFAULT NULL,
  `filaccCom2` int(11) DEFAULT NULL,
  `filaccBom1` int(11) DEFAULT NULL,
  `filaccBom2` int(11) DEFAULT NULL,
  `filaccRSW` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `active` tinyint(1) NOT NULL DEFAULT 0 COMMENT 'Indicates if the record is active'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `insumo`
--

CREATE TABLE `insumo` (
  `id_insumo` bigint(20) UNSIGNED NOT NULL,
  `id_bitacora` bigint(20) UNSIGNED NOT NULL,
  `id_barco` bigint(20) UNSIGNED NOT NULL,
  `stockrecAntP` int(11) DEFAULT NULL,
  `stockrecAntAM` int(11) DEFAULT NULL,
  `stockrecAntAH` int(11) DEFAULT NULL,
  `stockrecAntG` int(11) DEFAULT NULL,
  `fechaCarP` datetime DEFAULT NULL,
  `fechaCarAM` datetime DEFAULT NULL,
  `fechaCarAH` datetime DEFAULT NULL,
  `fechaCarG` datetime DEFAULT NULL,
  `litrosP` int(11) DEFAULT NULL,
  `litrosAM` int(11) DEFAULT NULL,
  `litrosAH` int(11) DEFAULT NULL,
  `litrosG` int(11) DEFAULT NULL,
  `stockZarP` int(11) DEFAULT NULL,
  `stockZarAM` int(11) DEFAULT NULL,
  `stockZarAH` int(11) DEFAULT NULL,
  `stockZarG` int(11) DEFAULT NULL,
  `stockRecP` int(11) DEFAULT NULL,
  `stockRecAM` int(11) DEFAULT NULL,
  `stockRecAH` int(11) DEFAULT NULL,
  `stockRecG` int(11) DEFAULT NULL,
  `conP` int(11) DEFAULT NULL,
  `conAM` int(11) DEFAULT NULL,
  `conAH` int(11) DEFAULT NULL,
  `conG` int(11) DEFAULT NULL,
  `solP` int(11) DEFAULT NULL,
  `solAM` int(11) DEFAULT NULL,
  `solAH` int(11) DEFAULT NULL,
  `solG` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `active` tinyint(1) NOT NULL DEFAULT 0 COMMENT 'Indicates if the record is active'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `attempts` tinyint(3) UNSIGNED NOT NULL,
  `reserved_at` int(10) UNSIGNED DEFAULT NULL,
  `available_at` int(10) UNSIGNED NOT NULL,
  `created_at` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `total_jobs` int(11) NOT NULL,
  `pending_jobs` int(11) NOT NULL,
  `failed_jobs` int(11) NOT NULL,
  `failed_job_ids` longtext NOT NULL,
  `options` mediumtext DEFAULT NULL,
  `cancelled_at` int(11) DEFAULT NULL,
  `created_at` int(11) NOT NULL,
  `finished_at` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000001_create_cache_table', 1),
(2, '0001_01_01_000002_create_jobs_table', 1),
(3, '2025_03_21_143848_create_barco_table', 1),
(4, '2025_03_21_151309_create_usuario_table', 1),
(5, '2025_03_22_142104_create_registro_table', 1),
(6, '2025_03_22_142120_create_horometro_table', 1),
(7, '2025_03_22_142134_create_insumo_table', 1),
(8, '2025_03_22_142151_create_opmp_table', 1),
(9, '2025_03_22_142157_create_opcm_table', 1),
(10, '2025_03_24_222335_create_optf_table', 1),
(11, '2025_03_28_151012_create_sessions_table', 1),
(12, '2025_04_01_050459_add_active_column_to_multiple_tables', 2);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `opcm`
--

CREATE TABLE `opcm` (
  `id_opcm` bigint(20) UNSIGNED NOT NULL,
  `id_bitacora` bigint(20) UNSIGNED NOT NULL,
  `id_barco` bigint(20) UNSIGNED NOT NULL,
  `fechahora` datetime DEFAULT NULL,
  `pace` int(11) DEFAULT NULL,
  `pser` int(11) DEFAULT NULL,
  `pemb` int(11) DEFAULT NULL,
  `tace` int(11) DEFAULT NULL,
  `plub` int(11) DEFAULT NULL,
  `pair` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `active` tinyint(1) NOT NULL DEFAULT 0 COMMENT 'Indicates if the record is active'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `opmp`
--

CREATE TABLE `opmp` (
  `id_opmp` bigint(20) UNSIGNED NOT NULL,
  `id_bitacora` bigint(20) UNSIGNED NOT NULL,
  `id_barco` bigint(20) UNSIGNED NOT NULL,
  `fechahora` datetime DEFAULT NULL,
  `rpm` int(11) DEFAULT NULL,
  `pace` int(11) DEFAULT NULL,
  `tace` int(11) DEFAULT NULL,
  `ppac` int(11) DEFAULT NULL,
  `tagu` int(11) DEFAULT NULL,
  `pcom` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `active` tinyint(1) NOT NULL DEFAULT 0 COMMENT 'Indicates if the record is active'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `optf`
--

CREATE TABLE `optf` (
  `id_optf` bigint(20) UNSIGNED NOT NULL,
  `id_bitacora` bigint(20) UNSIGNED NOT NULL,
  `id_barco` bigint(20) UNSIGNED NOT NULL,
  `fechahora` datetime DEFAULT NULL,
  `pace` int(11) DEFAULT NULL,
  `pser` int(11) DEFAULT NULL,
  `pemb` int(11) DEFAULT NULL,
  `tace` int(11) DEFAULT NULL,
  `plub` int(11) DEFAULT NULL,
  `pair` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `active` tinyint(1) NOT NULL DEFAULT 0 COMMENT 'Indicates if the record is active'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `registro`
--

CREATE TABLE `registro` (
  `id_bitacora` bigint(20) UNSIGNED NOT NULL,
  `id_barco` bigint(20) UNSIGNED NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `mot1` varchar(20) DEFAULT NULL,
  `mot2` varchar(20) DEFAULT NULL,
  `mot3` varchar(20) DEFAULT NULL,
  `zarpe` datetime DEFAULT NULL,
  `recalada` datetime DEFAULT NULL,
  `partidamp` datetime DEFAULT NULL,
  `paradamp` datetime DEFAULT NULL,
  `navegacion` decimal(5,1) DEFAULT NULL,
  `operacion` decimal(5,1) DEFAULT NULL,
  `obs` varchar(300) DEFAULT NULL,
  `modificador` varchar(255) DEFAULT NULL,
  `active` tinyint(1) NOT NULL DEFAULT 0 COMMENT 'Indicates if the record is active'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `payload` longtext NOT NULL,
  `last_activity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuario`
--

CREATE TABLE `usuario` (
  `id_usuario` bigint(20) UNSIGNED NOT NULL,
  `email` varchar(255) NOT NULL,
  `rol` enum('Admin','Motorista') NOT NULL DEFAULT 'Motorista',
  `password` varchar(4) NOT NULL,
  `active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `usuario`
--

INSERT INTO `usuario` (`id_usuario`, `email`, `rol`, `password`, `active`, `created_at`, `updated_at`) VALUES
(1, 'isaac.perez@camanchaca.cl', 'Motorista', '9783', 1, '2025-04-01 02:26:23', '2025-04-01 02:26:23'),
(2, 'd.p@camanchaca.cl', 'Motorista', '1111', 1, '2025-04-01 02:26:23', '2025-04-01 02:26:23'),
(3, 'nicolas.moraga@camanchaca.cl', 'Motorista', '3122', 1, '2025-04-01 02:26:23', '2025-04-01 02:26:23'),
(4, 'luis.zarate@camanchaca.cl', 'Motorista', '1565', 1, '2025-04-01 02:26:23', '2025-04-01 02:26:23'),
(5, 'cristian.malebran@camanchaca.cl', 'Motorista', '3283', 1, '2025-04-01 02:26:23', '2025-04-01 02:26:23'),
(6, 'claudio.vargas@camanchaca.cl', 'Motorista', '5646', 1, '2025-04-01 02:26:23', '2025-04-01 02:26:23'),
(7, 'fredy.vergara@camanchaca.cl', 'Motorista', '4286', 1, '2025-04-01 02:26:23', '2025-04-01 02:26:23'),
(8, 'alex.munoz@camanchaca.cl', 'Motorista', '5595', 1, '2025-04-01 02:26:23', '2025-04-01 02:26:23'),
(9, 'antonio.brunes@camanchaca.cl', 'Motorista', '2432', 1, '2025-04-01 02:26:23', '2025-04-01 02:26:23'),
(10, 'adrian.gonzalez@camanchaca.cl', 'Motorista', '8183', 1, '2025-04-01 02:26:23', '2025-04-01 02:26:23'),
(11, 'gonzalo.rodriguez@camanchaca.cl', 'Motorista', '8983', 1, '2025-04-01 02:26:23', '2025-04-01 02:26:23'),
(12, 'yohan.yovich@camanchaca.cl', 'Motorista', '4937', 1, '2025-04-01 02:26:23', '2025-04-01 02:26:23'),
(13, 'patricio.silva@camanchaca.cl', 'Motorista', '5271', 1, '2025-04-01 02:26:23', '2025-04-01 02:26:23'),
(14, 'cristian.silva@camanchaca.cl', 'Motorista', '3305', 1, '2025-04-01 02:26:23', '2025-04-01 02:26:23'),
(15, 'claudio.fuentes@camanchaca.cl', 'Motorista', '9736', 1, '2025-04-01 02:26:23', '2025-04-01 02:26:23'),
(16, 'gregorio.parra@camanchaca.cl', 'Motorista', '8824', 1, '2025-04-01 02:26:23', '2025-04-01 02:26:23'),
(17, 'camilo.silva@camanchaca.cl', 'Motorista', '3448', 1, '2025-04-01 02:26:23', '2025-04-01 02:26:23'),
(18, 'paul.abarzua@camanchaca.cl', 'Motorista', '5592', 1, '2025-04-01 02:26:23', '2025-04-01 02:26:23'),
(19, 'jose.recabal@camanchaca.cl', 'Motorista', '3964', 1, '2025-04-01 02:26:23', '2025-04-01 02:26:23'),
(20, 'jorge.hidalgo@camanchaca.cl', 'Motorista', '5558', 1, '2025-04-01 02:26:23', '2025-04-01 02:26:23'),
(21, 'luis.gomez@camanchaca.cl', 'Motorista', '4677', 1, '2025-04-01 02:27:14', '2025-04-01 02:27:14'),
(22, 'cristobal.vielma@camanchaca.cl', 'Admin', '9203', 1, '2025-04-01 02:27:14', '2025-04-01 05:54:40'),
(23, 'diego.munoz@camanchaca.cl', 'Admin', '9308', 1, '2025-04-01 02:27:14', '2025-04-01 05:54:47');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `barco`
--
ALTER TABLE `barco`
  ADD PRIMARY KEY (`id_barco`);

--
-- Indices de la tabla `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`);

--
-- Indices de la tabla `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`);

--
-- Indices de la tabla `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indices de la tabla `horometro`
--
ALTER TABLE `horometro`
  ADD PRIMARY KEY (`id_horometro`,`id_bitacora`,`id_barco`),
  ADD KEY `horometro_id_bitacora_foreign` (`id_bitacora`),
  ADD KEY `horometro_id_barco_foreign` (`id_barco`);

--
-- Indices de la tabla `insumo`
--
ALTER TABLE `insumo`
  ADD PRIMARY KEY (`id_insumo`,`id_bitacora`,`id_barco`),
  ADD KEY `insumo_id_bitacora_foreign` (`id_bitacora`),
  ADD KEY `insumo_id_barco_foreign` (`id_barco`);

--
-- Indices de la tabla `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indices de la tabla `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `opcm`
--
ALTER TABLE `opcm`
  ADD PRIMARY KEY (`id_opcm`,`id_bitacora`,`id_barco`),
  ADD KEY `opcm_id_bitacora_foreign` (`id_bitacora`),
  ADD KEY `opcm_id_barco_foreign` (`id_barco`);

--
-- Indices de la tabla `opmp`
--
ALTER TABLE `opmp`
  ADD PRIMARY KEY (`id_opmp`,`id_bitacora`,`id_barco`),
  ADD KEY `opmp_id_bitacora_foreign` (`id_bitacora`),
  ADD KEY `opmp_id_barco_foreign` (`id_barco`);

--
-- Indices de la tabla `optf`
--
ALTER TABLE `optf`
  ADD PRIMARY KEY (`id_optf`,`id_bitacora`,`id_barco`),
  ADD KEY `optf_id_bitacora_foreign` (`id_bitacora`),
  ADD KEY `optf_id_barco_foreign` (`id_barco`);

--
-- Indices de la tabla `registro`
--
ALTER TABLE `registro`
  ADD PRIMARY KEY (`id_bitacora`,`id_barco`),
  ADD KEY `registro_id_barco_foreign` (`id_barco`);

--
-- Indices de la tabla `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indices de la tabla `usuario`
--
ALTER TABLE `usuario`
  ADD PRIMARY KEY (`id_usuario`),
  ADD UNIQUE KEY `usuario_email_unique` (`email`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `barco`
--
ALTER TABLE `barco`
  MODIFY `id_barco` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT de la tabla `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT de la tabla `usuario`
--
ALTER TABLE `usuario`
  MODIFY `id_usuario` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=24;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `horometro`
--
ALTER TABLE `horometro`
  ADD CONSTRAINT `horometro_id_barco_foreign` FOREIGN KEY (`id_barco`) REFERENCES `barco` (`id_barco`) ON DELETE CASCADE,
  ADD CONSTRAINT `horometro_id_bitacora_foreign` FOREIGN KEY (`id_bitacora`) REFERENCES `registro` (`id_bitacora`) ON DELETE CASCADE;

--
-- Filtros para la tabla `insumo`
--
ALTER TABLE `insumo`
  ADD CONSTRAINT `insumo_id_barco_foreign` FOREIGN KEY (`id_barco`) REFERENCES `barco` (`id_barco`) ON DELETE CASCADE,
  ADD CONSTRAINT `insumo_id_bitacora_foreign` FOREIGN KEY (`id_bitacora`) REFERENCES `registro` (`id_bitacora`) ON DELETE CASCADE;

--
-- Filtros para la tabla `opcm`
--
ALTER TABLE `opcm`
  ADD CONSTRAINT `opcm_id_barco_foreign` FOREIGN KEY (`id_barco`) REFERENCES `barco` (`id_barco`) ON DELETE CASCADE,
  ADD CONSTRAINT `opcm_id_bitacora_foreign` FOREIGN KEY (`id_bitacora`) REFERENCES `registro` (`id_bitacora`) ON DELETE CASCADE;

--
-- Filtros para la tabla `opmp`
--
ALTER TABLE `opmp`
  ADD CONSTRAINT `opmp_id_barco_foreign` FOREIGN KEY (`id_barco`) REFERENCES `barco` (`id_barco`) ON DELETE CASCADE,
  ADD CONSTRAINT `opmp_id_bitacora_foreign` FOREIGN KEY (`id_bitacora`) REFERENCES `registro` (`id_bitacora`) ON DELETE CASCADE;

--
-- Filtros para la tabla `optf`
--
ALTER TABLE `optf`
  ADD CONSTRAINT `optf_id_barco_foreign` FOREIGN KEY (`id_barco`) REFERENCES `barco` (`id_barco`) ON DELETE CASCADE,
  ADD CONSTRAINT `optf_id_bitacora_foreign` FOREIGN KEY (`id_bitacora`) REFERENCES `registro` (`id_bitacora`) ON DELETE CASCADE;

--
-- Filtros para la tabla `registro`
--
ALTER TABLE `registro`
  ADD CONSTRAINT `registro_id_barco_foreign` FOREIGN KEY (`id_barco`) REFERENCES `barco` (`id_barco`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
