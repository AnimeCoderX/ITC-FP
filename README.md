# ITC-FP
BSCS 1st sem ITC final project 

# **CineMax: Movie Ticket Booking & Revenue Estimator**

**A cinema ticket booking project with a web frontend, a MySQL database, a Python console booking system, and a simple machine learning model that estimates ticket revenue.
**
**Features**

Website: Landing page with a "Now Showing" grid, a showtimes schedule, and a ticket inquiry form.
Database: MySQL schema with Movies, Screens, and Bookings tables. A UNIQUE constraint on (screen_id, seat_code) prevents double booking.
Console booking: Lists showtimes, shows a seat grid ([O] available, [X] booked), validates the seat choice, and saves the booking.
Revenue estimator: Linear regression (scikit-learn) that predicts revenue from tickets sold, plus a bar chart of bookings per movie (Matplotlib).
Report generator: Creates a Word project report with python-docx.
