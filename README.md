# CineMax | Movie Ticket Booking & Revenue Estimator

**CSCL 1108 · Section F · BSCS Semester 1 · Project 7**

Saim Salman, Mujtaba Haider, Muhib e Haider and Jamshed

CineMax displays four movies and five showtimes. The website lets visitors check inquiry details in their browser. It sends nothing and reserves no seats. Use the Python console for bookings and the second Python program to estimate revenue from the MySQL data.

## View the website

Open [frontend/index.html](frontend/index.html) in a browser with internet access for Bootstrap 5.3.3. Use **Movies** to reach the card grid, **Showtimes** to see the daily schedule, and **Ticket Inquiry** to check the form. The seat preview is an example. The console reads current availability.

## Set up the Python programs

Use Python 3.10 or newer and a running MySQL 8 server. The examples below use PowerShell from the repository root. The local tests used Python 3.14 and MySQL 8.0.

### 1. Install the libraries

```powershell
python -m pip install mysql-connector-python numpy scikit-learn matplotlib
```

### 2. Create the database once

In MySQL Workbench, connect to your local server, open [python/database/schema.sql](python/database/schema.sql) and run the whole script on a fresh database. It creates `movie_booking`, its three tables and sample data. The setup account needs permission to create the database and tables.

If these tables already exist, keep your data and skip the import. The script assumes empty tables and new IDs. Running it again can produce errors or duplicate sample rows.

The SQL examples update and delete the first demonstration booking inside a transaction. `ROLLBACK` restores it. The final `INNER JOIN` should show three Starfall tickets, including A1 and A2 at 14:00 and C3 at 19:00. These are demonstration records.

### 3. Connect locally

Both programs use `localhost`, port `3306` and user `root` by default. For another account or port, set only the values that differ in the same PowerShell window. For example, if your existing MySQL account is named cinemax, use

```powershell
$env:MYSQL_USER = "cinemax"
$env:MYSQL_PORT = "3306"
```

The account needs SELECT on the project tables and INSERT on Bookings. Each program prompts for the MySQL password unless `MYSQL_PASSWORD` is already set in the environment. Keep passwords out of the project files.

## Book one seat

```powershell
python python/booking.py
```

1. Choose an ID from the printed showtimes. On a fresh setup, ID 1 is Starfall at 14:00.
2. Check the five rows and eight columns. `[O]` means available and `[X]` means booked.
3. Enter a name and phone number, then choose a seat from A1 through E8. For example, try A1 to see a rejection, then B4 to save an available seat.
4. Run the program again and select the same showtime. B4 should now show `[X]`. Each run books one seat. A different showtime has its own seating grid.

## Estimate revenue and generate the chart

```powershell
python python/revenue_model.py
```

The program fits scikit-learn's `LinearRegression` using one input, the number of tickets sold per showtime. Each booking is one ticket. The training target is the ticket count multiplied by the movie's price. The program prints estimates for 10, 25 and 50 tickets and saves a Matplotlib chart to `python/bookings_per_movie.png`. Run it again after booking to refresh the chart.

With the original three demonstration bookings, the chart counts are 3, 0, 0 and 0 in movie ID order. The estimate for 10 tickets is Rs 8,000 because only Starfall has sales. This small example illustrates the calculation. Predictions beyond the sample range are uncertain, and 50 tickets exceed one show's 40 seats.

## GitHub Pages

Only the contents of `frontend/` belong on Pages. The Python programs run locally. After the team approves publishing and commits the frontend, a maintainer can publish that folder to a separate `gh-pages` branch with `git subtree push --prefix frontend origin gh-pages`. In **Settings → Pages**, choose **Deploy from a branch**, `gh-pages` and `/ (root)`. See [GitHub's publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

After deployment, check the expected address `https://animecoderx.github.io/ITC-FP/`, all three pages and their posters. Each team member should commit their own work under their own Git identity.

## Report

[Open the Word report](Movie_Booking_Project_Report.docx) for the ER diagram, screenshots, model explanation and test results. After editing the headings in Word, right-click the table of contents and choose **Update Field → Update entire table**.
