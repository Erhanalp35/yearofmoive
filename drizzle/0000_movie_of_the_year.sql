CREATE TABLE `movies` (
	`id` integer PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`award_year` integer NOT NULL,
	`rating` real NOT NULL,
	`genres` text NOT NULL,
	`synopsis` text NOT NULL,
	`image_url` text DEFAULT '' NOT NULL,
	`cast` text NOT NULL,
	`updated_at` text NOT NULL
);
