-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jun 01, 2025 at 11:54 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `echotel_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `bookings`
--

CREATE TABLE `bookings` (
  `id` int(11) NOT NULL,
  `room_id` int(11) NOT NULL,
  `guest_name` varchar(255) NOT NULL,
  `guest_email` varchar(255) NOT NULL,
  `guest_phone` varchar(50) DEFAULT NULL,
  `check_in_date` date NOT NULL,
  `check_out_date` date NOT NULL,
  `num_adults` int(11) NOT NULL,
  `num_children` int(11) DEFAULT 0,
  `total_price` decimal(10,2) DEFAULT NULL,
  `booking_status` varchar(50) DEFAULT 'pending',
  `notes` text DEFAULT NULL,
  `user_id` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `bookings`
--

INSERT INTO `bookings` (`id`, `room_id`, `guest_name`, `guest_email`, `guest_phone`, `check_in_date`, `check_out_date`, `num_adults`, `num_children`, `total_price`, `booking_status`, `notes`, `user_id`, `created_at`, `updated_at`) VALUES
(1, 1, 'U Are', 'uaresiomai@gmail.com', NULL, '2025-06-03', '2025-06-04', 1, 1, 1430.00, 'confirmed', '', 3, '2025-06-01 01:57:24', '2025-06-01 02:01:36');

-- --------------------------------------------------------

--
-- Table structure for table `contact_messages`
--

CREATE TABLE `contact_messages` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `subject` varchar(255) NOT NULL,
  `message` text NOT NULL,
  `is_read` tinyint(1) DEFAULT 0,
  `received_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `facilities`
--

CREATE TABLE `facilities` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `icon_url` varchar(255) DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `facilities`
--

INSERT INTO `facilities` (`id`, `name`, `description`, `icon_url`, `deleted_at`, `created_at`, `updated_at`) VALUES
(1, 'Breakfast', 'Breakfast is simply the first meal of the day, usually eaten in the morning after waking. It\'s the meal that breaks the overnight fast and is often described as \"the most important meal of the day\". Breakfast can vary greatly in different cultures and regions, with common options including cereals, eggs, toast, and various cooked dishes.', 'images/uploads/facilities/facility_icon_683bc855e3de24.57144427.svg', NULL, '2025-06-01 02:32:33', '2025-06-01 03:26:13'),
(2, 'WiFi', 'Wi-Fi is a technology that uses radio waves to connect devices to the internet and each other without wires.', 'images/uploads/facilities/facility_icon_683bc582bf9779.34173907.svg', NULL, '2025-06-01 03:14:10', '2025-06-01 03:14:10');

-- --------------------------------------------------------

--
-- Table structure for table `management_team`
--

CREATE TABLE `management_team` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `title` varchar(100) NOT NULL,
  `picture_path` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `display_order` int(11) NOT NULL DEFAULT 0 COMMENT 'Lower numbers display first',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `rooms`
--

CREATE TABLE `rooms` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `price_per_night` decimal(10,2) NOT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `features_description` text DEFAULT NULL,
  `facilities_description` text DEFAULT NULL,
  `guests_adults` int(11) DEFAULT NULL,
  `guests_children` int(11) DEFAULT NULL,
  `rating` int(11) DEFAULT NULL,
  `status` varchar(50) DEFAULT 'available',
  `deleted_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `rooms`
--

INSERT INTO `rooms` (`id`, `name`, `price_per_night`, `image_url`, `features_description`, `facilities_description`, `guests_adults`, `guests_children`, `rating`, `status`, `deleted_at`, `created_at`, `updated_at`) VALUES
(1, 'Single', 1430.00, 'images/uploads/rooms/room_683bd8fcbc4958.49295951.jpg', '1 Room, 1 Single Bed, 1 Bathroom', 'Wifi, Television, AC', 1, 1, 5, 'available', NULL, '2025-05-31 08:53:02', '2025-06-01 04:37:16'),
(2, 'Double', 2160.00, 'images/uploads/rooms/room_683c22ef907d67.89259598.jpg', '1 Rooms, 2 Queen Beds, 1 Bathroom', 'WiFi, Television, AC', 2, 2, 5, 'available', NULL, '2025-06-01 03:54:29', '2025-06-01 09:52:47');

-- --------------------------------------------------------

--
-- Table structure for table `room_facilities`
--

CREATE TABLE `room_facilities` (
  `room_id` int(11) NOT NULL,
  `facility_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `room_facilities`
--

INSERT INTO `room_facilities` (`room_id`, `facility_id`) VALUES
(1, 1),
(1, 2),
(2, 1),
(2, 2);

-- --------------------------------------------------------

--
-- Table structure for table `settings`
--

CREATE TABLE `settings` (
  `id` int(11) NOT NULL,
  `hotel_name` varchar(100) NOT NULL,
  `hotel_email` varchar(100) DEFAULT NULL,
  `hotel_phone` varchar(50) DEFAULT NULL,
  `hotel_address` text DEFAULT NULL,
  `hotel_tagline` varchar(255) DEFAULT NULL COMMENT 'Short description or tagline for the hotel',
  `currency_symbol` varchar(10) NOT NULL DEFAULT '₱' COMMENT 'Default currency symbol for prices',
  `gmap_iframe_src` text DEFAULT NULL,
  `shutdown_website` tinyint(1) NOT NULL DEFAULT 0,
  `shutdown_reason` text DEFAULT NULL,
  `social_facebook_url` varchar(255) DEFAULT NULL,
  `social_instagram_url` varchar(255) DEFAULT NULL,
  `social_twitter_url` varchar(255) DEFAULT NULL,
  `admin_items_per_page` int(11) NOT NULL DEFAULT 10 COMMENT 'Default items per page for admin tables',
  `copyright_text` varchar(255) DEFAULT NULL COMMENT 'Custom copyright text for footer',
  `about_intro_text` text DEFAULT NULL COMMENT 'Introduction text for About Us page',
  `about_story_title` varchar(255) DEFAULT NULL COMMENT 'Title for the story/main content section on About Us',
  `about_story_text` text DEFAULT NULL COMMENT 'Main content/story for About Us page',
  `about_stat_rooms` varchar(50) DEFAULT '100+ ROOMS' COMMENT 'Statistic for rooms on About Us page',
  `about_stat_customers` varchar(50) DEFAULT '500+ GUESTS' COMMENT 'Statistic for customers on About Us page',
  `about_stat_reviews` varchar(50) DEFAULT '200+ REVIEWS' COMMENT 'Statistic for reviews on About Us page',
  `about_stat_staff` varchar(50) DEFAULT '50+ STAFF' COMMENT 'Statistic for staff on About Us page',
  `meta_keywords` text DEFAULT NULL COMMENT 'Default meta keywords for SEO',
  `meta_author` varchar(100) DEFAULT NULL COMMENT 'Default meta author for SEO',
  `favicon_url` varchar(255) DEFAULT NULL COMMENT 'URL for the website favicon',
  `min_booking_nights` int(11) NOT NULL DEFAULT 1 COMMENT 'Minimum nights per booking',
  `max_booking_nights` int(11) NOT NULL DEFAULT 30 COMMENT 'Maximum nights per booking',
  `booking_lead_time_days` int(11) NOT NULL DEFAULT 0 COMMENT 'Minimum days in advance booking is allowed',
  `admin_records_per_page` int(11) NOT NULL DEFAULT 10,
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `settings`
--

INSERT INTO `settings` (`id`, `hotel_name`, `hotel_email`, `hotel_phone`, `hotel_address`, `hotel_tagline`, `currency_symbol`, `gmap_iframe_src`, `shutdown_website`, `shutdown_reason`, `social_facebook_url`, `social_instagram_url`, `social_twitter_url`, `admin_items_per_page`, `copyright_text`, `about_intro_text`, `about_story_title`, `about_story_text`, `about_stat_rooms`, `about_stat_customers`, `about_stat_reviews`, `about_stat_staff`, `meta_keywords`, `meta_author`, `favicon_url`, `min_booking_nights`, `max_booking_nights`, `booking_lead_time_days`, `admin_records_per_page`, `updated_at`) VALUES
(1, 'E & C Hotel', 'contact@echotel.com', '09474702028', '123 Hotel Street, City, Country', NULL, '₱', NULL, 0, NULL, NULL, NULL, NULL, 10, NULL, NULL, NULL, NULL, '100+ ROOMS', '500+ GUESTS', '200+ REVIEWS', '50+ STAFF', NULL, NULL, NULL, 1, 30, 0, 10, '2025-05-30 14:13:21');

-- --------------------------------------------------------

--
-- Table structure for table `testimonials`
--

CREATE TABLE `testimonials` (
  `id` int(11) NOT NULL,
  `user_name` varchar(255) NOT NULL,
  `testimonial_text` text NOT NULL,
  `rating` int(11) DEFAULT NULL,
  `status` varchar(50) DEFAULT 'pending',
  `user_id` int(11) DEFAULT NULL,
  `room_id` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `google_id` varchar(255) DEFAULT NULL,
  `auth_provider` varchar(50) DEFAULT NULL COMMENT 'Authentication method (e.g., google, email)',
  `password` varchar(255) NOT NULL,
  `phone_number` varchar(50) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `date_of_birth` date DEFAULT NULL,
  `profile_picture_path` varchar(255) DEFAULT NULL,
  `profile_picture_url` varchar(2048) DEFAULT NULL,
  `reset_token` varchar(255) DEFAULT NULL COMMENT 'Hashed password reset token',
  `reset_token_expires_at` timestamp NULL DEFAULT NULL COMMENT 'Expiry time for the reset token',
  `role` varchar(50) DEFAULT 'user',
  `is_active` tinyint(1) NOT NULL DEFAULT 1 COMMENT '1 = Active, 0 = Inactive/Deactivated',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `google_id`, `auth_provider`, `password`, `phone_number`, `address`, `date_of_birth`, `profile_picture_path`, `profile_picture_url`, `reset_token`, `reset_token_expires_at`, `role`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'John Paul Admin', 'jpcuevas.enc@gmail.com', NULL, NULL, '$2y$10$AKOhZGpZSvrBC2SKammSQuHIFhi.RXpmNgzMa3XskXOpWRo82R7EG', '09123456789', '123 Admin Street, City', NULL, NULL, NULL, NULL, NULL, 'admin', 1, '2025-05-30 16:06:26', '2025-05-30 16:06:26'),
(2, 'John Paul Medina Cuevas', 'johnpaul@gmail.com', NULL, NULL, '$2y$10$4sUzEwEKvPFSRX3AplXFAunWdNqT6eLJQM724uUZxw9DlHJpHCQga', '09919403049', 'Sitio baldias\r\nBrgy. Puttao, Solsona, Ilocos Norte', '2004-01-02', 'images/uploads/profiles/user_683b0d70316d89.41134678.jpg', NULL, NULL, NULL, 'user', 1, '2025-05-31 14:08:28', '2025-05-31 14:08:48'),
(3, 'U Are', 'uaresiomai@gmail.com', '115058168059911251694', 'google', '$2y$10$5zSEdbbu/trgPXQMUPnT4.K5Ln26ebDkRrhLS3l7TDVwlffr1kGqy', NULL, NULL, NULL, 'https://lh3.googleusercontent.com/a/ACg8ocJFOOglZpUUeTHqA2GPthGBJQzmX3dLCdhkdsoIoRuFrRgXcg=s96-c', NULL, NULL, NULL, 'user', 1, '2025-06-01 01:55:01', '2025-06-01 01:55:01');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `bookings`
--
ALTER TABLE `bookings`
  ADD PRIMARY KEY (`id`),
  ADD KEY `room_id` (`room_id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `contact_messages`
--
ALTER TABLE `contact_messages`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `facilities`
--
ALTER TABLE `facilities`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `management_team`
--
ALTER TABLE `management_team`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `rooms`
--
ALTER TABLE `rooms`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `room_facilities`
--
ALTER TABLE `room_facilities`
  ADD PRIMARY KEY (`room_id`,`facility_id`),
  ADD KEY `facility_id` (`facility_id`);

--
-- Indexes for table `settings`
--
ALTER TABLE `settings`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `testimonials`
--
ALTER TABLE `testimonials`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `room_id` (`room_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`),
  ADD UNIQUE KEY `google_id` (`google_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `bookings`
--
ALTER TABLE `bookings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `contact_messages`
--
ALTER TABLE `contact_messages`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `facilities`
--
ALTER TABLE `facilities`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `management_team`
--
ALTER TABLE `management_team`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `rooms`
--
ALTER TABLE `rooms`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `settings`
--
ALTER TABLE `settings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `testimonials`
--
ALTER TABLE `testimonials`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `bookings`
--
ALTER TABLE `bookings`
  ADD CONSTRAINT `bookings_ibfk_1` FOREIGN KEY (`room_id`) REFERENCES `rooms` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `bookings_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Constraints for table `room_facilities`
--
ALTER TABLE `room_facilities`
  ADD CONSTRAINT `room_facilities_ibfk_1` FOREIGN KEY (`room_id`) REFERENCES `rooms` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `room_facilities_ibfk_2` FOREIGN KEY (`facility_id`) REFERENCES `facilities` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `testimonials`
--
ALTER TABLE `testimonials`
  ADD CONSTRAINT `testimonials_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `testimonials_ibfk_2` FOREIGN KEY (`room_id`) REFERENCES `rooms` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
