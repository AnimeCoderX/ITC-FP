-- Run this setup once. The sample rows assume a fresh database with IDs starting at 1.
CREATE DATABASE IF NOT EXISTS movie_booking;
USE movie_booking;

-- Store each movie's details once so all its showtimes share the same price.
CREATE TABLE Movies (
    movie_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    genre VARCHAR(50),
    duration_min INT,
    ticket_price DECIMAL(8,2) NOT NULL
);

-- Each screen_id identifies one showtime. A movie can have several showtimes.
CREATE TABLE Screens (
    screen_id INT AUTO_INCREMENT PRIMARY KEY,
    movie_id INT NOT NULL,
    screen_name VARCHAR(20) NOT NULL,
    show_time VARCHAR(10) NOT NULL,
    total_rows INT NOT NULL DEFAULT 5,
    seats_per_row INT NOT NULL DEFAULT 8,
    FOREIGN KEY (movie_id) REFERENCES Movies(movie_id)
);

-- The screen_id foreign key links each customer booking to a showtime.
CREATE TABLE Bookings (
    booking_id INT AUTO_INCREMENT PRIMARY KEY,
    screen_id INT NOT NULL,
    customer_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    seat_code VARCHAR(5) NOT NULL,
    tickets_sold INT NOT NULL DEFAULT 1,
    booked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    -- B4 can be sold at different showtimes but only once per showtime.
    UNIQUE KEY uniq_seat (screen_id, seat_code),
    FOREIGN KEY (screen_id) REFERENCES Screens(screen_id)
);

INSERT INTO Movies (title, genre, duration_min, ticket_price) VALUES
('Starfall', 'Sci-Fi', 128, 800.00),
('Desert Heist', 'Action', 115, 700.00),
('Monsoon Love', 'Romance', 104, 600.00),
('Night Shift', 'Thriller', 98, 650.00);

INSERT INTO Screens (movie_id, screen_name, show_time) VALUES
(1, 'Screen 1', '14:00'),
(1, 'Screen 1', '19:00'),
(2, 'Screen 2', '16:00'),
(3, 'Screen 3', '18:00'),
(4, 'Screen 2', '21:00');

-- Demonstration bookings, not historical sales.
INSERT INTO Bookings (screen_id, customer_name, phone, seat_code, tickets_sold) VALUES
(1, 'Ali Khan', '0300-1234567', 'A1', 1),
(1, 'Sara Ahmed', '0321-7654321', 'A2', 1),
(2, 'Hamza Raza', '0333-1112223', 'C3', 1);

-- LAST_INSERT_ID() returns the first ID from the sample insert above.
SET @sample_id = LAST_INSERT_ID();
-- Run the UPDATE and DELETE together so ROLLBACK can undo both changes.
START TRANSACTION;
UPDATE Bookings SET phone = '0300-0000000' WHERE booking_id = @sample_id;
SELECT booking_id, customer_name, phone FROM Bookings WHERE booking_id = @sample_id;
DELETE FROM Bookings WHERE booking_id = @sample_id;
SELECT COUNT(*) AS remaining_sample_rows FROM Bookings WHERE booking_id = @sample_id;
ROLLBACK;  -- Undo both examples so all three sample bookings remain.

-- Follow the booking to its showtime, then to the movie for the title and price.
SELECT b.booking_id, b.customer_name, m.title, s.screen_name, s.show_time, b.seat_code, m.ticket_price
FROM Bookings b
INNER JOIN Screens s ON b.screen_id = s.screen_id
INNER JOIN Movies m ON s.movie_id = m.movie_id;
