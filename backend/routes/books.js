const express = require('express');
const router = express.Router();
const Book = require('../models/Book');

// Fallback in-memory dataset
const fallbackBooks = [
  {
    id: 1,
    title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
    author: 'Robert C. Martin',
    category: 'Software Engineering',
    isbn: '978-0132350884',
    available: true
  },
  {
    id: 2,
    title: 'Introduction to Algorithms (CLRS)',
    author: 'Thomas H. Cormen, Charles E. Leiserson',
    category: 'Computer Science',
    isbn: '978-0262033848',
    available: false
  },
  {
    id: 3,
    title: 'Design Patterns: Elements of Reusable Object-Oriented Software',
    author: 'Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides',
    category: 'Software Engineering',
    isbn: '978-0201633610',
    available: true
  },
  {
    id: 4,
    title: 'Full Stack React Projects',
    author: 'Shama Hoque',
    category: 'Web Development',
    isbn: '978-1839215414',
    available: true
  },
  {
    id: 5,
    title: 'Node.js Design Patterns',
    author: 'Mario Casciaro, Luciano Mammino',
    category: 'Web Development',
    isbn: '978-1839214110',
    available: false
  },
  {
    id: 6,
    title: 'Database System Concepts',
    author: 'Abraham Silberschatz, Henry F. Korth',
    category: 'Database Systems',
    isbn: '978-0078022159',
    available: true
  }
];

/**
 * @route   GET /api/v1/books
 * @desc    Return all books from MongoDB (or fallback)
 * @access  Public
 */
router.get('/', async (req, res, next) => {
  try {
    let books = [];
    try {
      books = await Book.find().sort({ createdAt: -1 });
    } catch (dbErr) {
      console.warn('Mongoose query fallback:', dbErr.message);
    }

    if (!books || books.length === 0) {
      books = fallbackBooks;
    }

    return res.status(200).json({
      success: true,
      count: books.length,
      data: books
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   POST /api/v1/books
 * @desc    Create a new book in MongoDB
 * @access  Public
 */
router.post('/', async (req, res, next) => {
  try {
    const { title, author, category, isbn, available } = req.body;
    const newBook = await Book.create({
      title,
      author,
      category,
      isbn,
      available: available !== undefined ? available : true
    });

    return res.status(201).json({
      success: true,
      message: 'Book created successfully in MongoDB',
      data: newBook
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
