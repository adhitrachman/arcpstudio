-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- Generation Time: Jul 11, 2026 at 10:38 AM
-- Server version: 10.4.28-MariaDB
-- PHP Version: 8.2.4

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `jarpul`
--

-- --------------------------------------------------------

--
-- Table structure for table `admin_users`
--

CREATE TABLE `admin_users` (
  `id` int(10) UNSIGNED NOT NULL,
  `username` varchar(80) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `admin_users`
--

INSERT INTO `admin_users` (`id`, `username`, `password_hash`, `created_at`) VALUES
(1, 'admin', '$2y$10$V2mOjG7rtHGwlSh4ENsfBeFMCl6ldTiWJZhmPpvXmLU435jfftL/.', '2026-07-11 08:00:40');

-- --------------------------------------------------------

--
-- Table structure for table `portfolio_items`
--

CREATE TABLE `portfolio_items` (
  `id` int(10) UNSIGNED NOT NULL,
  `category` varchar(50) NOT NULL,
  `title` varchar(180) NOT NULL,
  `description` text DEFAULT NULL,
  `video_url` varchar(255) DEFAULT NULL,
  `thumbnail` varchar(255) DEFAULT NULL,
  `duration` varchar(10) DEFAULT '0:00',
  `before_image` varchar(255) DEFAULT NULL,
  `after_image` varchar(255) DEFAULT NULL,
  `sort_order` int(10) UNSIGNED NOT NULL DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `portfolio_items`
--

INSERT INTO `portfolio_items` (`id`, `category`, `title`, `description`, `video_url`, `thumbnail`, `duration`, `before_image`, `after_image`, `sort_order`, `created_at`, `updated_at`) VALUES
(202, 'short_form', 'Short-form clip 1', 'Reels / Shorts content editing sample', 'https://youtube.com/shorts/r3WlS2pFC2Y?si=D7PooYTxdLp0RWXg', 'assets/uploads/isi-7-20260711101149.png', '0:30', '', '', 1, '2026-07-11 08:34:13', '2026-07-11 08:34:13'),
(203, 'short_form', 'Short-form clip 2', 'Reels / Shorts content editing sample', 'dQw4w9WgXcQ', '', '0:15', '', '', 2, '2026-07-11 08:34:13', '2026-07-11 08:34:13'),
(204, 'short_form', 'Short-form clip 3', 'Reels / Shorts content editing sample', 'dQw4w9WgXcQ', 'assets/uploads/isi-5-20260711101453.png', '0:45', '', '', 3, '2026-07-11 08:34:13', '2026-07-11 08:34:13'),
(205, 'long_form', 'Long-form video 1', 'Podcast / Documentary style edit sample', 'https://youtu.be/Y7VZ-krWvlE?si=_FF22q14kWtowHJG', '', '12:30', '', '', 4, '2026-07-11 08:34:13', '2026-07-11 08:34:13'),
(206, 'motion_graphics', 'Animation clip 1', 'Animated title & transition sample', 'dQw4w9WgXcQ', '', '0:05', '', '', 5, '2026-07-11 08:34:13', '2026-07-11 08:34:13'),
(207, 'color_grading', 'Cinematic Grading sample 1', 'Color grading done in DaVinci Resolve', '', '', '0:00', 'assets/uploads/isi-5-20260711101657.png', 'assets/uploads/5mw1ww9oatn4y7f-20260711101701.jpg', 6, '2026-07-11 08:34:13', '2026-07-11 08:34:13'),
(208, 'long_form', 'Long-form video 2', 'Podcast / Documentary style edit sample', 'dQw4w9WgXcQ', '', '08:45', '', '', 7, '2026-07-11 08:34:13', '2026-07-11 08:34:13'),
(209, 'motion_graphics', 'Animation clip 2', 'Animated title & transition sample', 'dQw4w9WgXcQ', '', '0:10', '', '', 8, '2026-07-11 08:34:13', '2026-07-11 08:34:13'),
(210, 'color_grading', 'Cinematic Grading sample 2', 'Color grading done in DaVinci Resolve', '', '', '0:00', '', '', 9, '2026-07-11 08:34:13', '2026-07-11 08:34:13'),
(211, 'motion_graphics', 'Animation clip 3', 'Animated title & transition sample', 'dQw4w9WgXcQ', '', '0:08', '', '', 10, '2026-07-11 08:34:13', '2026-07-11 08:34:13'),
(212, 'short_form', 'Short-form clip 4', 'Reels / Shorts content editing sample', 'dQw4w9WgXcQ', '', '0:20', '', '', 11, '2026-07-11 08:34:13', '2026-07-11 08:34:13');

-- --------------------------------------------------------

--
-- Table structure for table `settings`
--

CREATE TABLE `settings` (
  `id` int(10) UNSIGNED NOT NULL,
  `section_name` varchar(60) NOT NULL,
  `key_name` varchar(80) NOT NULL,
  `key_value` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `settings`
--

INSERT INTO `settings` (`id`, `section_name`, `key_name`, `key_value`) VALUES
(1, 'profile', 'name', 'ARCP Studio'),
(2, 'profile', 'footer', 'Video editing & visuals · Freelance'),
(3, 'hero', 'eyebrow', 'A.R.C.P — Freelance Video Editor'),
(4, 'hero', 'title', 'Video editing and visuals that capture attention'),
(5, 'hero', 'copy', 'Freelance videographer and editor. I turn raw footage into content people stop to watch — from social to cinematic.'),
(6, 'hero', 'whatsapp_number', '6281234567890'),
(7, 'hero', 'whatsapp_message', 'Hi Aditya, I want to discuss a video project.'),
(8, 'hero', 'video_url', '<iframe width=\"560\" height=\"315\" src=\"https://www.youtube.com/embed/hTcBL_bg29A?si=Cci5lwv9pm1EDNFe\" title=\"YouTube video player\" frameborder=\"0\" allow=\"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share\" referrerpolicy=\"strict-origin-when-cross-origin\" allowfullscreen></iframe>'),
(9, 'about', 'kicker', '00:01 — Who I am'),
(10, 'about', 'title', 'Behind the lens and the timeline'),
(11, 'about', 'copy_1', 'I\'m Aditya, the videographer and editor behind ARCP Studio. I treat every project as a story first — whether it\'s an after-movie, an event highlight, or a social edit, it gets a clear concept before a single cut.'),
(12, 'about', 'copy_2', 'I\'m meticulous about the details that hold attention: transitions with purpose, clean SFX, and music that drives engagement — always properly licensed and copyright-safe (Artlist, Envato), so your content stays clear of takedowns.'),
(13, 'about', 'copy_3', 'Every brief is different, so I shape the edit around your goals and your audience. Tell me what you\'re making, and I\'ll help it land.'),
(14, 'about', 'tools', 'Premiere Pro, After Effects, DaVinci Resolve, Photoshop, Audition, CapCut'),
(15, 'about', 'certification_text', 'Certification — coming August 2026'),
(16, 'about', 'portrait_image', 'assets/uploads/stevejobs-20260711103411.jpg'),
(17, 'showreel', 'kicker', '00:02 — Video profile'),
(18, 'showreel', 'title', 'See how I work'),
(19, 'showreel', 'video_url', '<iframe width=\"560\" height=\"315\" src=\"https://www.youtube.com/embed/hTcBL_bg29A?si=Cci5lwv9pm1EDNFe\" title=\"YouTube video player\" frameborder=\"0\" allow=\"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share\" referrerpolicy=\"strict-origin-when-cross-origin\" allowfullscreen></iframe>'),
(20, 'contact', 'kicker', '00:03 — Get in touch'),
(21, 'contact', 'title', 'Have a project in mind?'),
(22, 'contact', 'copy', 'The fastest way to reach me is WhatsApp. Tell me what you\'re working on and I\'ll get back to you.'),
(23, 'contact', 'email', 'hello@arcpstudio.com'),
(24, 'contact', 'instagram', 'arcp.studio'),
(25, 'contact', 'tiktok', 'arcp.studio'),
(26, 'contact', 'linkedin', 'Coming soon');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `admin_users`
--
ALTER TABLE `admin_users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`);

--
-- Indexes for table `portfolio_items`
--
ALTER TABLE `portfolio_items`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `settings`
--
ALTER TABLE `settings`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_section_key` (`section_name`,`key_name`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `admin_users`
--
ALTER TABLE `admin_users`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `portfolio_items`
--
ALTER TABLE `portfolio_items`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=213;

--
-- AUTO_INCREMENT for table `settings`
--
ALTER TABLE `settings`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=521;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
