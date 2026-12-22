DROP TABLE IF EXISTS portfolio_items;
DROP TABLE IF EXISTS settings;
DROP TABLE IF EXISTS admin_users;

-- Admin Users Table
CREATE TABLE admin_users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(80) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Settings Table (Key-Value)
CREATE TABLE settings (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  section_name VARCHAR(60) NOT NULL,
  key_name VARCHAR(80) NOT NULL,
  key_value TEXT NOT NULL,
  UNIQUE KEY unique_section_key (section_name, key_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Portfolio Items Table
CREATE TABLE portfolio_items (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  category VARCHAR(50) NOT NULL, -- 'short_form', 'long_form', 'motion_graphics', 'color_grading'
  title VARCHAR(180) NOT NULL,
  description TEXT NULL,
  video_url VARCHAR(255) NULL, -- YouTube video/shorts URL or ID
  thumbnail VARCHAR(255) NULL,
  duration VARCHAR(10) NULL DEFAULT '0:00',
  before_image VARCHAR(255) NULL, -- For color_grading before image
  after_image VARCHAR(255) NULL,  -- For color_grading after image
  sort_order INT UNSIGNED NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert Default Admin User (username: admin, password: Jarpul123! - hashed using bcrypt in PHP)
-- We will handle admin creation dynamically in PHP to ensure safe hashing if table is empty.

-- Insert Default Settings
INSERT INTO settings (section_name, key_name, key_value) VALUES
  ('profile', 'name', 'ARCP Studio'),
  ('profile', 'footer', 'Video editing & visuals · Freelance'),
  
  ('hero', 'eyebrow', 'A.R.C.P — Freelance Video Editor'),
  ('hero', 'title', 'Video editing and visuals that capture attention'),
  ('hero', 'copy', 'Freelance videographer and editor. I turn raw footage into content people stop to watch — from social to cinematic.'),
  ('hero', 'whatsapp_number', '6281234567890'),
  ('hero', 'whatsapp_message', 'Hi Aditya, I want to discuss a video project.'),
  ('hero', 'video_url', ''), -- Default empty hero video loop, fallback to placeholder text
  
  ('about', 'kicker', '00:01 — Who I am'),
  ('about', 'title', 'Behind the lens and the timeline'),
  ('about', 'copy_1', 'I\'m Aditya, the videographer and editor behind ARCP Studio. I treat every project as a story first — whether it\'s an after-movie, an event highlight, or a social edit, it gets a clear concept before a single cut.'),
  ('about', 'copy_2', 'I\'m meticulous about the details that hold attention: transitions with purpose, clean SFX, and music that drives engagement — always properly licensed and copyright-safe (Artlist, Envato), so your content stays clear of takedowns.'),
  ('about', 'copy_3', 'Every brief is different, so I shape the edit around your goals and your audience. Tell me what you\'re making, and I\'ll help it land.'),
  ('about', 'tools', 'Premiere Pro, After Effects, DaVinci Resolve, Photoshop, Audition, CapCut'),
  ('about', 'certification_text', 'Certification — coming August 2026'),
  ('about', 'portrait_image', ''),
  
  ('showreel', 'kicker', '00:02 — Video profile'),
  ('showreel', 'title', 'See how I work'),
  ('showreel', 'video_url', 'https://www.youtube.com/embed/dQw4w9WgXcQ'), -- Default showreel placeholder
  
  ('contact', 'kicker', '00:03 — Get in touch'),
  ('contact', 'title', 'Have a project in mind?'),
  ('contact', 'copy', 'The fastest way to reach me is WhatsApp. Tell me what you\'re working on and I\'ll get back to you.'),
  ('contact', 'email', 'hello@arcpstudio.com'),
  ('contact', 'instagram', 'arcp.studio'),
  ('contact', 'tiktok', 'arcp.studio'),
  ('contact', 'linkedin', 'Coming soon');

-- Insert Initial Portfolio Placeholders
INSERT INTO portfolio_items (category, title, description, video_url, thumbnail, duration, sort_order) VALUES
  ('short_form', 'Short-form clip 1', 'Reels / Shorts content editing sample', 'dQw4w9WgXcQ', '', '0:30', 1),
  ('short_form', 'Short-form clip 2', 'Reels / Shorts content editing sample', 'dQw4w9WgXcQ', '', '0:15', 2),
  ('short_form', 'Short-form clip 3', 'Reels / Shorts content editing sample', 'dQw4w9WgXcQ', '', '0:45', 3),
  ('short_form', 'Short-form clip 4', 'Reels / Shorts content editing sample', 'dQw4w9WgXcQ', '', '0:20', 4),
  
  ('long_form', 'Long-form video 1', 'Podcast / Documentary style edit sample', 'dQw4w9WgXcQ', '', '12:30', 1),
  ('long_form', 'Long-form video 2', 'Podcast / Documentary style edit sample', 'dQw4w9WgXcQ', '', '08:45', 2),
  
  ('motion_graphics', 'Animation clip 1', 'Animated title & transition sample', 'dQw4w9WgXcQ', '', '0:05', 1),
  ('motion_graphics', 'Animation clip 2', 'Animated title & transition sample', 'dQw4w9WgXcQ', '', '0:10', 2),
  ('motion_graphics', 'Animation clip 3', 'Animated title & transition sample', 'dQw4w9WgXcQ', '', '0:08', 3);

-- Color grading items need before/after images, video URL is optional
INSERT INTO portfolio_items (category, title, description, video_url, before_image, after_image, sort_order) VALUES
  ('color_grading', 'Cinematic Grading sample 1', 'Color grading done in DaVinci Resolve', '', '', '', 1),
  ('color_grading', 'Cinematic Grading sample 2', 'Color grading done in DaVinci Resolve', '', '', '', 2);
