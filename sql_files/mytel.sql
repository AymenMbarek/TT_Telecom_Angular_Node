-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1
-- Généré le : ven. 31 jan. 2025 à 12:09
-- Version du serveur : 10.4.32-MariaDB
-- Version de PHP : 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `mytel`
--

-- --------------------------------------------------------

--
-- Structure de la table `efactures`
--

CREATE TABLE `efactures` (
  `id` int(11) NOT NULL,
  `numero_facture` varchar(512) NOT NULL,
  `date_facture` datetime NOT NULL,
  `montant` int(11) NOT NULL,
  `status` varchar(512) NOT NULL,
  `date_creation` datetime NOT NULL,
  `userId` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `efactures`
--

INSERT INTO `efactures` (`id`, `numero_facture`, `date_facture`, `montant`, `status`, `date_creation`, `userId`) VALUES
(3, 'FAC-1738321713753', '2025-01-31 11:08:33', 50, 'Payée', '2025-01-31 11:08:33', 20),
(4, 'FAC-1738321718638', '2025-01-31 11:08:38', 30, 'Unpaid', '2025-01-31 11:08:38', 20);

-- --------------------------------------------------------

--
-- Structure de la table `offres`
--

CREATE TABLE `offres` (
  `id` int(11) NOT NULL,
  `titre` varchar(512) NOT NULL,
  `description` varchar(512) NOT NULL,
  `prix` int(11) NOT NULL,
  `est_flash` tinyint(1) NOT NULL,
  `duree_flash` varchar(512) NOT NULL,
  `userId` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `offres`
--

INSERT INTO `offres` (`id`, `titre`, `description`, `prix`, `est_flash`, `duree_flash`, `userId`) VALUES
(7, 'Offre 1', 'Description de l\'offre 1', 30, 0, 'N/A', 15),
(8, 'Offre 2', 'Description de l\'offre 2', 50, 0, 'N/A', 15),
(9, 'Offre 1', 'Description de l\'offre 1', 30, 0, 'N/A', 15),
(10, 'Offre 1', 'Description de l\'offre 1', 30, 0, 'N/A', 15),
(11, 'Offre 3', 'Description de l\'offre 3', 70, 0, 'N/A', 15),
(12, 'Offre 1', 'Description de l\'offre 1', 30, 0, 'N/A', 15),
(13, 'Offre 1', 'Description de l\'offre 1', 30, 0, 'N/A', 15),
(14, 'Offre 3', 'Description de l\'offre 3', 70, 0, 'N/A', 15),
(15, 'Offre 1', 'Description de l\'offre 1', 30, 0, 'N/A', 15),
(16, 'Offre 2', 'Description de l\'offre 2', 50, 0, 'N/A', 16),
(17, 'Offre 1', 'Description de l\'offre 1', 30, 0, 'N/A', 16),
(18, 'Offre 2', 'Description de l\'offre 2', 50, 0, 'N/A', 17),
(19, 'Offre 2', 'Description de l\'offre 2', 50, 0, 'N/A', 17),
(20, 'Offre 2', 'Description de l\'offre 2', 50, 0, 'N/A', 17),
(21, 'Offre 2', 'Description de l\'offre 2', 50, 0, 'N/A', 18),
(22, 'Offre 2', 'Description de l\'offre 2', 50, 0, 'N/A', 18),
(23, 'Offre 1', 'Description de l\'offre 1', 30, 0, 'N/A', 18),
(24, 'Offre 2', 'Description de l\'offre 2', 50, 0, 'N/A', 19),
(25, 'Offre 1', 'Description de l\'offre 1', 30, 0, 'N/A', 19),
(26, 'Offre 2', 'Description de l\'offre 2', 50, 0, 'N/A', 19),
(27, 'Offre 3', 'Description de l\'offre 3', 70, 0, 'N/A', 19),
(28, 'Offre 3', 'Description de l\'offre 3', 70, 0, 'N/A', 19),
(29, 'Offre 2', 'Description de l\'offre 2', 50, 0, 'N/A', 20),
(30, 'Offre 2', 'Description de l\'offre 2', 50, 0, 'N/A', 20),
(31, 'Offre 1', 'Description de l\'offre 1', 30, 0, 'N/A', 20);

-- --------------------------------------------------------

--
-- Structure de la table `user`
--

CREATE TABLE `user` (
  `id` int(11) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `username` varchar(255) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `address` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `user`
--

INSERT INTO `user` (`id`, `email`, `password`, `username`, `phone`, `address`) VALUES
(1, 'test@example.com', '$2a$10$dGHNLnbLADmn9FnaRI2hKOVZxszfo2UG0A8req8Y4hVdVmpEQRNMy', NULL, NULL, NULL),
(2, 'test@yahoo.fr', '$2a$10$vL8Y3Ww4E3K4d9WxUsZas.iszrQIUSJ80NVFfDio3H9tQyT4rg88O', NULL, NULL, NULL),
(3, 'tst@yahoo.fr', '$2a$10$BdWBzDIOoeBw9lEjjSGQ2enuQJGICPvsBR.gG8EVIyyKKIemIUi4a', NULL, NULL, NULL),
(5, 'test23@example.com', '$2a$10$g3SdzF7ULt.HhbQy6oGkRechlRhIxveD5..XyiepAlLs2rOPkwoe.', NULL, NULL, NULL),
(6, 'aymen@yahoo.fr', '$2a$10$pdE.0AbeEJovD1GEsYV6HeRp2M8JaajdoHNUj.B79nMipHqnzrygq', NULL, NULL, NULL),
(7, 'testing2@yahoo.fr', '$2a$10$ZifeZs40Os4OcMdDaU63F.unijQWpd9fTlFgxJ2ZLmI0yOYXhB5Le', NULL, NULL, NULL),
(8, 'test235@example.com', '$2a$10$2Vx5kK6uuQCKqsjZtcFXwut1omo3IKvIWt7w21UMH8iwm/9WxSDuy', NULL, NULL, NULL),
(9, 'ahmed@yahoo.fr', '$2a$10$QRVJgWQnOknqQ1db9zY7GeIYbtAbH17cKPrYokLAUEST04Um8G9ZC', NULL, NULL, NULL),
(10, 'testttt@gmail.fr', '$2a$10$OOQqdI7Jm5ovcVesViAe6e0kyerEO39ylDSxZq12BY/rtcaDYTGqK', NULL, NULL, NULL),
(11, 'karim@yahoo.fr', '$2a$10$ELyDOnEmi66TTZte.NW.Ku0GtmtYAmZujxijCH5MksKIhtxctB/6S', NULL, NULL, NULL),
(12, 'rafika@yahoo.fr', '$2a$10$plW0SFToKk8iQ4wODpj0X.tiFb/o4eucxw6SZFdI.fwsUZRY.OWgO', 'rafika machfer', '97000111', 'mahdia'),
(13, 'testiii@yahoo.fr', '$2a$10$qcPP9PP6yjih/BsCo1jtou6e7n3bqEvuLpzou75raPAZLymjJi88S', NULL, NULL, NULL),
(14, 'azer@yahoo.fr', '$2a$10$cepU05DddPAdy5EQosxVy.Cq32RCwGIcBBbJ8DzKD01rvzNJbiy.K', NULL, NULL, NULL),
(15, 'mbarek@yahoo.fr', '$2a$10$AcmInzYS0aQZT09f83LK4uXkAxGpZt/8vQ1gW48UHSamKvZGp/S96', NULL, NULL, NULL),
(16, 'abdesslem@yahoo.fr', '$2a$10$tUp32KguEAj6n6x2M/AqcOl0yNSMqUJiIoxyoPjD7RIR3xg6yeu6G', NULL, NULL, NULL),
(17, 'aaaaaaaaa@yahoo.fr', '$2a$10$je0Dzf253R8pLUDtkvzvMu9ZfV2bzbHOs0HkBf5.E2mo4R9F44wfC', NULL, NULL, NULL),
(18, 'go@yahoo.fr', '$2a$10$NzyOFTaN7ZPcdKUkwESzWexxw/Q7VWg7YSQTxhWM3FoWNEfsWDytW', NULL, NULL, NULL),
(19, 'work@yahoo.fr', '$2a$10$pfU3pto/IBkPR.dDXYzPAOQIVJ2mmm8Wqgy911sK8vhq/Yz3wROQG', NULL, NULL, NULL),
(20, 'test@hotmail.com', '$2a$10$AmYgL39k6iz.jOjQp/wsfuLZJbfEbwVDbf7bjpFDW6v/YN255jJSC', NULL, NULL, NULL);

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `efactures`
--
ALTER TABLE `efactures`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `offres`
--
ALTER TABLE `offres`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `user`
--
ALTER TABLE `user`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `efactures`
--
ALTER TABLE `efactures`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT pour la table `offres`
--
ALTER TABLE `offres`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=32;

--
-- AUTO_INCREMENT pour la table `user`
--
ALTER TABLE `user`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
