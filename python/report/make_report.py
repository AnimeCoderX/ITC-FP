from docx import Document
from docx.shared import Pt

doc = Document()
style = doc.styles["Normal"]
style.font.name = "Calibri"
style.font.size = Pt(11)

doc.add_heading("Movie Ticket Booking & Revenue Estimator", 0)
doc.add_paragraph("Project Report")

doc.add_heading("1. Introduction", 1)
doc.add_paragraph(
    "This project is a movie ticket booking system for a cinema. It includes a responsive "
    "web frontend, a MySQL database, a Python console booking system, and a machine learning "
    "component that estimates ticket revenue."
)

doc.add_heading("2. Frontend (HTML / Bootstrap)", 1)
doc.add_paragraph(
    "The landing page (index.html) has a cinema hero banner and a 'Now Showing' card grid built "
    "with Bootstrap. It links to a Showtimes Schedule page (showtimes.html) and a Ticket Inquiry "
    "form (inquiry.html)."
)

doc.add_heading("3. MySQL Database", 1)
doc.add_paragraph(
    "The database has three tables: Movies (movie details and ticket price), Screens (showtimes "
    "per movie and screen), and Bookings (customer seat reservations). A UNIQUE constraint on "
    "(screen_id, seat_code) prevents double booking. Ticket details are retrieved using INNER JOIN "
    "across the three tables."
)

doc.add_heading("4. Python Booking System", 1)
doc.add_paragraph(
    "The Python program connects to MySQL, lists showtimes, reads already-booked seats, displays "
    "a seat grid using nested loops ([O] = available, [X] = booked), validates the customer's "
    "seat choice, and inserts the new booking."
)

doc.add_heading("5. AI Component", 1)
doc.add_paragraph(
    "A Simple Linear Regression model (scikit-learn, one input variable: tickets sold) estimates "
    "ticket revenue. A Matplotlib bar chart shows the number of bookings per movie."
)

doc.add_heading("6. Conclusion", 1)
doc.add_paragraph(
    "The project combines web design, relational database design, Python database programming, "
    "and basic machine learning into one working ticket booking and revenue estimation system."
)

import os

OUT_DIR = os.path.dirname(os.path.abspath(__file__))
doc.save(os.path.join(OUT_DIR, "Movie_Booking_Project_Report.docx"))
print("saved")
