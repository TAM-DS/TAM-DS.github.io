"""Independent SQLite reproduction of two agents acting on the same observation."""
import sqlite3
import tempfile
import threading
import unittest
from concurrent.futures import ThreadPoolExecutor
from contextlib import closing
from pathlib import Path


def book(unique_slot):
    with tempfile.TemporaryDirectory() as folder:
        db = Path(folder) / 'inventory.db'
        with closing(sqlite3.connect(db)) as setup:
            setup.execute('CREATE TABLE sales (request TEXT PRIMARY KEY, slot TEXT NOT NULL)')
            if unique_slot:
                setup.execute('CREATE UNIQUE INDEX capacity ON sales(slot)')
        both_read = threading.Barrier(2, timeout=10)

        def agent(request):
            with closing(sqlite3.connect(db, timeout=10)) as conn:
                observed = conn.execute('SELECT COUNT(*) FROM sales WHERE slot=?', ('F-30',)).fetchone()[0]
                both_read.wait()
                try:
                    with conn:
                        conn.execute('INSERT INTO sales VALUES (?, ?)', (request, 'F-30'))
                    return observed, request, 'confirmed'
                except sqlite3.IntegrityError as error:
                    if 'sales.slot' not in str(error):
                        raise
                    return observed, request, 'taken'

        with ThreadPoolExecutor(max_workers=2) as pool:
            decisions = list(pool.map(agent, ('A', 'B')))
        with closing(sqlite3.connect(db)) as audit:
            sold = [row[0] for row in audit.execute('SELECT request FROM sales')]
        return decisions, sold


class ReservationTests(unittest.TestCase):
    def test_two_buyers_one_slot(self):
        for unique, expected in [(False, 2), (True, 1)]:
            with self.subTest(unique=unique):
                decisions, sold = book(unique)
                self.assertEqual([row[0] for row in decisions], [0, 0])
                self.assertEqual(len(sold), expected)
                self.assertCountEqual(sold, [r for _, r, status in decisions if status == 'confirmed'])
                self.assertEqual(max(0, len(sold)-1)*250000, 0 if unique else 250000)
