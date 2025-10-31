const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

let books = [];

app.post('/books', (req, res) => {
  const { bookNo, title, price } = req.body;
  if (!bookNo || !title || !price) {
    return res.status(400).json({ message: 'Please provide bookNo, title, and price.' });
  }
  const existingBook = books.find(b => b.bookNo === bookNo);
  if (existingBook) {
    return res.status(400).json({ message: 'Book with this number already exists.' });
  }
  const newBook = { bookNo, title, price };
  books.push(newBook);
  res.status(201).json({ message: 'Book added successfully!', book: newBook });
});

app.get('/books', (req, res) => {
  res.json(books);
});

app.get('/books/:bookNo', (req, res) => {
  const book = books.find(b => b.bookNo === parseInt(req.params.bookNo));
  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }
  res.json(book);
});

app.delete('/books/:bookNo', (req, res) => {
  const index = books.findIndex(b => b.bookNo === parseInt(req.params.bookNo));
  if (index === -1) {
    return res.status(404).json({ message: 'Book not found' });
  }
  books.splice(index, 1);
  res.json({ message: 'Book deleted successfully' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
