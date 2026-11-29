# Database

The following files in this folder are BookTalk's CREATE scripts. You should run `book.sql` first, then `account_review_comment.sql`. The `seed_test.sql` file creates user test data. Run this after everything in the project (BOOK, ACCOUNT, REVIEW, COMMENT) has been created.

## Get started

To start, you should:

1. Download the monthly dumps available in OpenLibrary's website (You only need the 'Authors' and 'Works' dumps. Covers are not needed because they can be fetched directly from covers.openlibrary.org).

2. Run `load_dumps.py`. But before that, create temporary, unlogged tables `RAW_WORKS_DATA` and `RAW_AUTHORS_DATA` in PostgreSQL for the `load_dumps.py` script to work (it also needs a connection string in the form of `postgresql://user_name:password@host_name:port/database_name`).

3. Assuming you made the "BOOK" table with its indexes and author lookups (in `book.sql`), run the `book_add_raw_data()` procedure. This uses the raw data from the unlogged tables to turn them into proper rows for the "BOOK" table.

4. After you're done, you can run the queries `DROP TABLE RAW_WORKS_DATA` and `DROP TABLE RAW_AUTHORS_DATA` to delete the unlogged tables.

## **IMPORTANT! READ BEFORE DOING THE STEPS ABOVE!**

**BEFORE RUNNING `load_dumps.py` YOU SHOULD KNOW that it takes A LOT OF SPACE to load data from the monthly dumps.** The script loads the amount of books that you want to pass in as the third argument (the first two are the file paths for the works and authors dumps). The script (by default) loads in 100,000 rows of data if no third argument is given. 100,000 rows takes very small space on your computer, compared to 1,000,000 or 10,000,000.

**I advise against doing this if you do not have enough space on your computer. I have not found a replacable alternative to loading/displaying 100,000 (or more) rows of data.**

But, assuming you're doing this on another computer with LOTS of space capable of handling lots of gigabytes of data, after you've done steps 1-4, you can do the following:

1. In a terminal, run `pg_dump -U user_name -h host_name -d database_name -t '"BOOK"' -Fc -f book.dump`. Replace 'user_name', 'host_name' and 'database_name' with their respective names. This will create a dump file small enough to put in a flash drive. Copy that file and put it in a flash drive if you have one.

2. Plug in your flash drive on your other computer (make sure you have the "BOOK" table set up with no rows on your other computer!), and paste the book.dump-file there. Assuming you're connected to the PostgreSQL database, now run `pg_restore -U user_name -d database_name --data-only -n public -h host_name -t BOOK --single-transaction book.dump`. Replace 'user_name', 'host_name' and 'database_name' with their respective names. This will now put the "BOOK" table in your database.
