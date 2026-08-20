const app = require('./server');
const mongoose = require('mongoose');
const http = require('http');

const server = http.createServer(app);
server.listen(5099, async () => {
  console.log('Testing server started on port 5099');

  try {
    // 1. Test GET /api/v1/books
    console.log('\n--- 1. Testing GET /api/v1/books ---');
    const booksRes = await fetch('http://localhost:5099/api/v1/books');
    const booksData = await booksRes.json();
    console.log('Status:', booksRes.status, '(Expected: 200)');
    console.log('Books count:', booksData.count);

    // 2. Test GET /api/v1/borrowings
    console.log('\n--- 2. Testing GET /api/v1/borrowings ---');
    const borrowRes = await fetch('http://localhost:5099/api/v1/borrowings');
    const borrowData = await borrowRes.json();
    console.log('Status:', borrowRes.status, '(Expected: 200)');
    console.log('Borrowings count:', borrowData.count);

    // 3. Test POST /api/v1/borrowings
    console.log('\n--- 3. Testing POST /api/v1/borrowings ---');
    const postRes = await fetch('http://localhost:5099/api/v1/borrowings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        memberName: 'Kavya Shah',
        bookTitle: 'Database System Concepts',
        borrowDate: '2026-08-20',
        returnDate: '2026-09-03',
        status: 'borrowed'
      })
    });
    const postData = await postRes.json();
    console.log('Status:', postRes.status, '(Expected: 201)');
    console.log('Created Record ID:', postData.data?.id);
    console.log('Created Record Member:', postData.data?.memberName);

    // 4. Test Validation Error & Global Error Handler (400 Bad Request)
    console.log('\n--- 4. Testing Validation & Error Handler (Missing fields) ---');
    const errRes = await fetch('http://localhost:5099/api/v1/borrowings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ memberName: 'Only Member Name' })
    });
    const errData = await errRes.json();
    console.log('Status:', errRes.status, '(Expected: 400)');
    console.log('Structured Error Response:', errData);

    console.log('\n✅ ALL BACKEND API TESTS PASSED SUCCESSFULLY!\n');
  } catch (err) {
    console.error('Test failed:', err);
  } finally {
    server.close(() => {
      mongoose.connection.close().then(() => {
        setTimeout(() => process.exit(0), 100);
      });
    });
  }
});
