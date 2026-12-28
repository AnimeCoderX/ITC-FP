import os
from getpass import getpass

import mysql.connector

# Both programs use the same local MySQL settings.
DB_CONFIG = {
    "host": "localhost",
    "port": int(os.getenv("MYSQL_PORT", "3306")),
    "user": os.getenv("MYSQL_USER", "root"),
    "database": "movie_booking",
}

ROWS = 5
SEATS_PER_ROW = 8


def get_conn():
    # Ask once per run if the password is missing from the environment.
    if "password" not in DB_CONFIG:
        DB_CONFIG["password"] = os.getenv("MYSQL_PASSWORD") or getpass("MySQL password: ")
    return mysql.connector.connect(**DB_CONFIG)


def list_showtimes():
    conn = get_conn()
    cur = conn.cursor()
    # Join each showtime with its movie to display the title and ticket price.
    cur.execute("""
        SELECT s.screen_id, m.title, s.screen_name, s.show_time, m.ticket_price
        FROM Screens s
        INNER JOIN Movies m ON s.movie_id = m.movie_id
    """)
    rows = cur.fetchall()
    conn.close()
    print("\nID | Movie | Screen | Time | Price")
    for r in rows:
        print(f"{r[0]} | {r[1]} | {r[2]} | {r[3]} | Rs {r[4]}")
    return rows


def get_booked_seats(screen_id):
    conn = get_conn()
    cur = conn.cursor()
    # The same seat can be available at a different showtime.
    cur.execute("SELECT seat_code FROM Bookings WHERE screen_id = %s", (screen_id,))
    # Each result is a one-item tuple. Collect the seat codes in a set for quick lookup.
    booked = {row[0] for row in cur.fetchall()}
    conn.close()
    return booked


def show_seat_grid(booked):
    print("\n     " + "   ".join(str(c + 1) for c in range(SEATS_PER_ROW)))
    # The outer loop selects a row (A to E). The inner loop builds its seats (1 to 8).
    for r in range(ROWS):
        letter = chr(ord("A") + r)
        line = []
        for c in range(SEATS_PER_ROW):
            code = f"{letter}{c + 1}"
            line.append("[X]" if code in booked else "[O]")
        print(f"{letter}   " + " ".join(line))
    print("\n[O] = available   [X] = booked")


def book_seat(screen_id, name, phone, seat_code):
    conn = get_conn()
    cur = conn.cursor()
    try:
        # Pass the values separately for the %s placeholders. Each seat is one ticket.
        cur.execute(
            "INSERT INTO Bookings (screen_id, customer_name, phone, seat_code, tickets_sold) "
            "VALUES (%s, %s, %s, %s, 1)",
            (screen_id, name, phone, seat_code),
        )
        # Save the booking so the next run shows this seat as taken.
        conn.commit()
        print(f"Booked seat {seat_code} for {name}.")
    except mysql.connector.IntegrityError as error:
        # Someone else may have booked the seat since we displayed the grid.
        if error.errno != 1062:  # Only a duplicate key means the seat was taken.
            raise
        print("Seat was just taken. Please choose another.")
    finally:
        conn.close()


def valid_seat(code, booked):
    # A1 and A01 must never represent two different bookings.
    code = code.upper()
    if len(code) != 2 or code[0] not in "ABCDE":
        return False
    return code[1] in "12345678" and code not in booked


def main():
    print("=== Movie Ticket Booking ===")
    showtimes = list_showtimes()
    if not showtimes:
        print("No showtimes available.")
        return
    # input() returns text, so compare it with the IDs as strings.
    valid_ids = {str(row[0]) for row in showtimes}
    while True:
        raw = input("\nEnter showtime ID: ").strip()
        if raw in valid_ids:
            screen_id = int(raw)
            break
        print("No showtime with that ID. Try again.")
    booked = get_booked_seats(screen_id)
    show_seat_grid(booked)

    # Stop before asking for customer details if no seat is available.
    if len(booked) == ROWS * SEATS_PER_ROW:
        print("This showtime is fully booked.")
        return

    while True:
        name = input("Customer name: ").strip()
        if 1 <= len(name) <= 100:
            break
        print("Enter a name of up to 100 characters.")
    while True:
        phone = input("Phone: ").strip()
        # Check the digits but keep the original phone formatting for storage.
        digits = phone.replace("-", "").replace(" ", "").removeprefix("+")
        if len(phone) <= 20 and digits.isascii() and digits.isdigit() and 7 <= len(digits) <= 15:
            break
        print("Enter 7 to 15 digits, with optional spaces, hyphens or a leading +.")
    while True:
        seat = input("Choose seat (e.g. A3): ").strip().upper()
        if valid_seat(seat, booked):
            break
        print("Invalid or already booked seat.")

    book_seat(screen_id, name, phone, seat)


# Importing get_conn in revenue_model.py should not start a booking.
if __name__ == "__main__":
    main()
