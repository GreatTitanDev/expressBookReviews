const express = require('express');
const axios = require('axios');
const books = require('./booksdb.js');
const { isValid, users } = require('./auth_users.js');

const publicUsers = express.Router();
const API_URL = process.env.BOOK_API_URL || 'http://localhost:5000';

publicUsers.post('/register', (req, res) => {
  const { username, password } = req.body;
  const cleanUsername = typeof username === 'string' ? username.trim() : '';

  if (!cleanUsername || typeof password !== 'string' || !password.trim()) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  if (!isValid(cleanUsername)) {
    return res.status(409).json({ message: 'User already exists' });
  }

  users.push({ username: cleanUsername, password });
  return res.status(201).json({ message: 'User successfully registered. Now you can login' });
});

publicUsers.get('/', (req, res) => {
  return res.status(200).json(books);
});

publicUsers.get('/isbn/:isbn', (req, res) => {
  const book = books[req.params.isbn];

  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }

  return res.status(200).json(book);
});

publicUsers.get('/author/:author', (req, res) => {
  const author = req.params.author.toLowerCase();
  const matches = Object.values(books).filter(book =>
    book.author.toLowerCase().includes(author)
  );

  return res.status(200).json(matches);
});

publicUsers.get('/title/:title', (req, res) => {
  const title = req.params.title.toLowerCase();
  const matches = Object.values(books).filter(book =>
    book.title.toLowerCase().includes(title)
  );

  return res.status(200).json(matches);
});

publicUsers.get('/review/:isbn', (req, res) => {
  const book = books[req.params.isbn];

  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }

  if (Object.keys(book.reviews).length === 0) {
    return res.status(200).json({ message: 'No reviews found for this book.' });
  }

  return res.status(200).json(book.reviews);
});

async function getAllBooks() {
  const response = await axios.get(`${API_URL}/`);
  return response.data;
}

function getBooksByISBN(isbn) {
  return axios.get(`${API_URL}/isbn/${encodeURIComponent(isbn)}`)
    .then(response => response.data);
}

function getBooksByAuthor(author) {
  return axios.get(`${API_URL}/author/${encodeURIComponent(author)}`)
    .then(response => response.data);
}

function getBooksByTitle(title) {
  return axios.get(`${API_URL}/title/${encodeURIComponent(title)}`)
    .then(response => response.data);
}

module.exports.general = publicUsers;
module.exports.getAllBooks = getAllBooks;
module.exports.getBooksByISBN = getBooksByISBN;
module.exports.getBooksByAuthor = getBooksByAuthor;
module.exports.getBooksByTitle = getBooksByTitle;
