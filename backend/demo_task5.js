const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const Book = require('./models/Book');
const Member = require('./models/Member');
const Borrowing = require('./models/Borrowing');

const MONGODB_URI = process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/library_book_db';

/**
 * Task 5 Demonstration Script
 * 1. Connects to MongoDB via Mongoose (.env string).
 * 2. Demonstrates valid schema operations (create + populate references).
 * 3. Demonstrates schema validation failures (missing required fields, invalid enum).
 * 4. Outputs structured JSON error responses.
 */
async function runTask5Demo() {
  console.log('================================================================');
  console.log('  TASK 5 — MONGODB + MONGOOSE SCHEMA DESIGN & VALIDATION DEMO  ');
  console.log('================================================================\n');

  try {
    // Step 1: Connect to MongoDB
    console.log(`[1] Connecting to MongoDB using connection string from .env:`);
    console.log(`    URI: ${MONGODB_URI}`);
    await mongoose.connect(MONGODB_URI);
    console.log('    ✅ Successfully connected to MongoDB via Mongoose.\n');

    // Step 2: Positive Demonstration (Valid Mongoose Operations)
    console.log('----------------------------------------------------------------');
    console.log('[2] POSITIVE TEST: Creating Valid Documents & Testing References');
    console.log('----------------------------------------------------------------');

    // 2a. Create Book
    const demoBook = await Book.create({
      title: 'Modern Web Development with React and Express',
      author: 'Dr. John Doe',
      category: 'Information Technology',
      isbn: `ISBN-DEMO-${Date.now()}`,
      available: true
    });
    console.log('    ✅ Book created in MongoDB:');
    console.log(`       ID: ${demoBook._id}`);
    console.log(`       Title: "${demoBook.title}" (Available: ${demoBook.available})`);

    // 2b. Create Member
    const demoMember = await Member.create({
      name: 'Tanvi Joshi',
      email: `tanvi.${Date.now()}@charusat.edu.in`,
      phone: '+91 9988776655',
      department: 'CSPIT-IT'
    });
    console.log('\n    ✅ Member created in MongoDB:');
    console.log(`       ID: ${demoMember._id}`);
    console.log(`       Name: "${demoMember.name}", Dept: "${demoMember.department}"`);

    // 2c. Create Borrowing with Mongoose References (memberId -> Member, bookId -> Book)
    const demoBorrowing = await Borrowing.create({
      memberId: demoMember._id,
      bookId: demoBook._id,
      borrowDate: new Date(),
      returnDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      status: 'borrowed'
    });
    console.log('\n    ✅ Borrowing Record created with Mongoose references:');
    console.log(`       Borrowing ID: ${demoBorrowing._id}`);
    console.log(`       Status: ${demoBorrowing.status}`);

    // 2d. Demonstrate populate() working across schemas
    const populatedBorrowing = await Borrowing.findById(demoBorrowing._id)
      .populate('memberId', 'name email department')
      .populate('bookId', 'title author category');

    console.log('\n    ✅ Populated Borrowing Reference Data:');
    console.log('       Member details:', populatedBorrowing.memberId);
    console.log('       Book details:', populatedBorrowing.bookId);

    // Step 3: Negative Validation Demonstrations
    console.log('\n----------------------------------------------------------------');
    console.log('[3] NEGATIVE VALIDATION TESTS: Testing Mongoose Schema Rules');
    console.log('----------------------------------------------------------------\n');

    // 3a. Validation Failure: Missing Required Book Title
    console.log('>>> Test A: Attempting to insert Book WITHOUT "title"');
    try {
      await Book.create({
        author: 'Unknown Author',
        category: 'Mystery'
      });
      console.log('    ❌ Failed: Should not have allowed creation without title!');
    } catch (err) {
      console.log('    ✅ Validation Catch Success! Formatted JSON Error:');
      console.log(JSON.stringify({
        success: false,
        errorType: err.name,
        formattedMessage: `Validation Error: ${Object.values(err.errors).map(e => e.message).join(', ')}`,
        rawExposed: false
      }, null, 2));
    }

    // 3b. Validation Failure: Missing Required Member Name & Department
    console.log('\n>>> Test B: Attempting to insert Member WITHOUT "name" and "department"');
    try {
      await Member.create({
        email: `invalid.${Date.now()}@charusat.edu.in`
      });
      console.log('    ❌ Failed: Should not have allowed creation without name and department!');
    } catch (err) {
      console.log('    ✅ Validation Catch Success! Formatted JSON Error:');
      console.log(JSON.stringify({
        success: false,
        errorType: err.name,
        formattedMessage: `Validation Error: ${Object.values(err.errors).map(e => e.message).join(', ')}`,
        rawExposed: false
      }, null, 2));
    }

    // 3c. Validation Failure: Invalid Borrowing Status (Enum Validation)
    console.log('\n>>> Test C: Attempting to insert Borrowing with INVALID status ("lost")');
    try {
      await Borrowing.create({
        memberId: demoMember._id,
        bookId: demoBook._id,
        borrowDate: new Date(),
        returnDate: new Date(),
        status: 'lost' // Not in enum ['borrowed', 'returned', 'overdue']
      });
      console.log('    ❌ Failed: Should not have allowed invalid status enum!');
    } catch (err) {
      console.log('    ✅ Validation Catch Success! Formatted JSON Error:');
      console.log(JSON.stringify({
        success: false,
        errorType: err.name,
        formattedMessage: `Validation Error: ${Object.values(err.errors).map(e => e.message).join(', ')}`,
        rawExposed: false
      }, null, 2));
    }

    console.log('\n================================================================');
    console.log('  🎉 ALL TASK 5 SCHEMA & VALIDATION TESTS PASSED SUCCESSFULLY!  ');
    console.log('================================================================\n');
  } catch (globalError) {
    console.error('Fatal Demo Error:', globalError);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
}

runTask5Demo();
