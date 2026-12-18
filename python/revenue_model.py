import os
import sys

import matplotlib

matplotlib.use("Agg")  # save charts to file, works without a display
import matplotlib.pyplot as plt
import mysql.connector
import numpy as np
from sklearn.linear_model import LinearRegression

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "python"))
from booking import DB_CONFIG  # reuse the same DB settings as the booking system

HERE = os.path.dirname(os.path.abspath(__file__))


def get_conn():
    return mysql.connector.connect(**DB_CONFIG)


def load_screen_sales():
    """Tickets sold and revenue for every screen (screens with no sales included)."""
    conn = get_conn()
    cur = conn.cursor()
    cur.execute("""
        SELECT s.screen_id, m.title, m.ticket_price, COUNT(b.booking_id)
        FROM Screens s
        INNER JOIN Movies m ON s.movie_id = m.movie_id
        LEFT JOIN Bookings b ON b.screen_id = s.screen_id
        GROUP BY s.screen_id, m.title, m.ticket_price
    """)
    rows = cur.fetchall()
    conn.close()
    return rows


def load_bookings_per_movie():
    conn = get_conn()
    cur = conn.cursor()
    cur.execute("""
        SELECT m.title, COUNT(b.booking_id)
        FROM Movies m
        LEFT JOIN Screens s ON s.movie_id = m.movie_id
        LEFT JOIN Bookings b ON b.screen_id = s.screen_id
        GROUP BY m.movie_id, m.title
        ORDER BY m.movie_id
    """)
    rows = cur.fetchall()
    conn.close()
    return rows


def train_revenue_model(rows):
    # Feature: tickets sold. Target: revenue (tickets * ticket price).
    X = np.array([[r[3]] for r in rows], dtype=float)
    y = np.array([float(r[2]) * r[3] for r in rows], dtype=float)
    model = LinearRegression()
    model.fit(X, y)
    return model


def plot_bookings_per_movie(rows, path):
    titles = [r[0] for r in rows]
    counts = [r[1] for r in rows]
    plt.figure(figsize=(8, 4.5))
    plt.bar(titles, counts, color="#0d6efd")
    plt.title("Bookings per Movie")
    plt.xlabel("Movie")
    plt.ylabel("Number of bookings")
    plt.tight_layout()
    plt.savefig(path, dpi=120)
    plt.close()


def main():
    sales = load_screen_sales()
    model = train_revenue_model(sales)

    print("=== Revenue Estimator (Linear Regression: tickets sold -> revenue) ===")
    print(f"Slope (avg revenue per ticket): Rs {model.coef_[0]:.2f}")
    print(f"Intercept: Rs {model.intercept_:.2f}")
    for tickets in (10, 25, 50):
        est = model.predict([[tickets]])[0]
        print(f"Estimated revenue for {tickets} tickets: Rs {est:,.2f}")

    chart_path = os.path.join(HERE, "bookings_per_movie.png")
    plot_bookings_per_movie(load_bookings_per_movie(), chart_path)
    print(f"\nChart saved to: {chart_path}")


if __name__ == "__main__":
    main()
