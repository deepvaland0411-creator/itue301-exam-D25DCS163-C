const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const Book = require('./models/Book');
const Member = require('./models/Member');
const Borrowing = require('./models/Borrowing');

const MONGODB_URI = process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/library_book_db';

const initialBooks = [
  {
    title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
    author: 'Robert C. Martin',
    category: 'Software Engineering',
    isbn: '978-0132350884',
    available: true
  },
  {
    title: 'Introduction to Algorithms (CLRS)',
    author: 'Thomas H. Cormen, Charles E. Leiserson',
    category: 'Computer Science',
    isbn: '978-0262033848',
    available: false
  },
  {
    title: 'Design Patterns: Elements of Reusable Object-Oriented Software',
    author: 'Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides',
    category: 'Software Engineering',
    isbn: '978-0201633610',
    available: true
  },
  {
    title: 'Full Stack React Projects',
    author: 'Shama Hoque',
    category: 'Web Development',
    isbn: '978-1839215414',
    available: true
  },
  {
    title: 'Node.js Design Patterns',
    author: 'Mario Casciaro, Luciano Mammino',
    category: 'Web Development',
    isbn: '978-1839214110',
    available: false
  },
  {
    title: 'Database System Concepts',
    author: 'Abraham Silberschatz, Henry F. Korth',
    category: 'Database Systems',
    isbn: '978-0078022159',
    available: true
  }
];

const initialMembers = [
  {
    name: 'Aarav Sharma',
    email: 'aarav.sharma@charusat.edu.in',
    phone: '+91 9876543210',
    department: 'Information Technology'
  },
  {
    name: 'Priya Patel',
    email: 'priya.patel@charusat.edu.in',
    phone: '+91 9876543211',
    department: 'Computer Engineering'
  },
  {
    name: 'Rohan Shah',
    email: 'rohan.shah@charusat.edu.in',
    phone: '+91 9876543212',
    department: 'Computer Science & Engineering'
  }
];

async function seedDatabase() {
  try {
    console.log(`Connecting to MongoDB: ${MONGODB_URI}`);
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB.');

    // Clear existing collections
    await Book.deleteMany({});
    await Member.deleteMany({});
    await Borrowing.deleteMany({});
    console.log('Cleared existing collections.');

    // Insert Books
    const createdBooks = await Book.insertMany(initialBooks);
    console.log(`Inserted ${createdBooks.length} books into MongoDB.`);

    // Insert Members
    const createdMembers = await Member.insertMany(initialMembers);
    console.log(`Inserted ${createdMembers.length} members into MongoDB.`);

    // Insert Borrowings with Mongoose references
    const initialBorrowings = [
      {
        memberId: createdMembers[0]._id,
        bookId: createdBooks[0]._id,
        borrowDate: new Date('2026-08-01'),
        returnDate: new Date('2026-08-15'),
        status: 'returned'
      },
      {
        memberId: createdMembers[1]._id,
        bookId: createdBooks[1]._id,
        borrowDate: new Date('2026-08-10'),
        returnDate: new Date('2026-08-24'),
        status: 'borrowed'
      },
      {
        memberId: createdMembers[2]._id,
        bookId: createdBooks[4]._id,
        borrowDate: new Date('2026-07-20'),
        returnDate: new Date('2026-08-03'),
        status: 'overdue'
      }
    ];

    const createdBorrowings = await Borrowing.insertMany(initialBorrowings);
    console.log(`Inserted ${createdBorrowings.length} borrowing records with references into MongoDB.`);

    console.log('\n🎉 MongoDB database successfully seeded and ready for MongoDB Compass inspection!\n');
    console.log(`Database Name: library_book_db`);
    console.log(`Collections: books, members, borrowings`);
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
}

seedDatabase();
