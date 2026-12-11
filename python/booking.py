import mysql.connector

DB_CONFIG = {
    "host": "localhost",
    "user": "root",
    "password": "syedhaider",
    "database": "movie_booking",
}

ROWS = 5
SEATS_PER_ROW = 8


def get_conn():
    return mysql.connector.connect(**DB_CONFIG)


def list_showtimes():
    conn = get_conn()
    cur = conn.cursor()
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
    cur.execute("SELECT seat_code FROM Bookings WHERE screen_id = %s", (screen_id,))
    booked = {row[0] for row in cur.fetchall()}
    conn.close()
    return booked


def show_seat_grid(booked):
    print("\n    " + " ".join(str(c + 1) for c in range(SEATS_PER_ROW)))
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
        cur.execute(
            "INSERT INTO Bookings (screen_id, customer_name, phone, seat_code, tickets_sold) "
            "VALUES (%s, %s, %s, %s, 1)",
            (screen_id, name, phone, seat_code),
        )
        conn.commit()
        print(f"Booked seat {seat_code} for {name}.")
    except mysql.connector.IntegrityError:
        print("Seat was just taken. Please choose another.")
    finally:
        conn.close()


def valid_seat(code, booked):
    if len(code) < 2 or code[0].upper() not in "ABCDE":
        return False
    if not code[1:].isdigit():
        return False
    num = int(code[1:])
    return 1 <= num <= SEATS_PER_ROW and code.upper() not in booked


def main():
    print("=== Movie Ticket Booking ===")
    showtimes = list_showtimes()
    valid_ids = {row[0] for row in showtimes}
    while True:
        raw = input("\nEnter showtime ID: ").strip()
        if raw.isdigit() and int(raw) in valid_ids:
            screen_id = int(raw)
            break
        print("No showtime with that ID. Try again.")
    booked = get_booked_seats(screen_id)
    show_seat_grid(booked)

    name = input("Customer name: ")
    phone = input("Phone: ")
    while True:
        seat = input("Choose seat (e.g. A3): ").strip().upper()
        if valid_seat(seat, booked):
            break
        print("Invalid or already booked seat.")

    book_seat(screen_id, name, phone, seat)

if __name__ == "__main__":
    main()
