# Library Book Management System

**Course**: ITUE301 — Advanced Web Development Frameworks (AY 2026–27)  
**Department**: Faculty of Technology and Engineering — CSPIT-IT  
**Examination**: Open-Book Practical Examination (SET B)  

---

## 1. Project Name
**Library Book Management System (Set B)**  
A full-stack MERN application (React + Express.js + MongoDB/Mongoose) designed to digitize and manage college library books, members, and borrowing loan transactions with real-time status indicators.

---

## 2. Frontend Setup and Run Command

### Prerequisites
- Node.js (v18+)
- npm

### Installation & Run Steps
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install frontend dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Access the web application in your browser:
   ```text
   http://localhost:5173
   ```

---

## 3. Backend Setup and Run Command

### Installation & Run Steps
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install backend dependencies:
   ```bash
   npm install
   ```
3. Start the backend Express server:
   ```bash
   npm start
   # or
   node server.js
   ```
4. The backend REST API will run at:
   ```text
   http://localhost:5000
   ```

#### Additional Backend Commands:
- **Seed Initial Data into MongoDB**:
  ```bash
  npm run seed
  ```
- **Run Task 5 Schema Validation & Demonstration**:
  ```bash
  npm run demo:task5
  ```
- **Run Automated REST API Tests**:
  ```bash
  npm test
  ```

---

## 4. MongoDB Setup

### Database Configuration
- **Database Engine**: MongoDB (Local Instance / MongoDB Community Server)
- **Default Connection URI**: `mongodb://127.0.0.1:27017/library_book_db`
- **Database Name**: `library_book_db`
- **Collections**:
  - `books` — Book inventory records
  - `members` — Student and faculty profiles
  - `borrowings` — Loan records with references to `Member` and `Book`

### Inspecting via MongoDB Compass
1. Launch **MongoDB Compass**.
2. Paste the connection string:
   ```text
   mongodb://127.0.0.1:27017
   ```
3. Click **Connect**.
4. Select the **`library_book_db`** database from the left sidebar to inspect documents in `books`, `members`, and `borrowings`.

---

## 5. Required Environment Variables

Environment variables are managed in `.env` at the root and in the `backend/` folder (a `.env.example` template is provided and tracked in Git):

| Variable Name | Description | Default / Example Value |
| :--- | :--- | :--- |
| `PORT` | Port on which the Express server listens | `5000` |
| `MONGODB_URI` | MongoDB connection URI string | `mongodb://127.0.0.1:27017/library_book_db` |

### Sample `.env` Content:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/library_book_db
```

> **Note**: `.env` is listed in `.gitignore` and must never be committed to Git.

---

## Project Structure
```
AWDF_exam/
├── frontend/                  # React Frontend (Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── BookCard.jsx   # Task 1: Reusable BookCard component with availability badge
│   │   │   └── Navbar.jsx     # Task 1 & 2: Navigation bar
│   │   ├── pages/
│   │   │   ├── HomePage.jsx   # Task 1 & 2: Home dashboard
│   │   │   ├── BooksPage.jsx  # Task 1 & 4: Live catalog with data, loading & error states
│   │   │   └── BorrowPage.jsx # Task 1 & 2: Controlled borrowing form & live preview
│   │   ├── App.jsx            # React Router setup (/, /books, /borrow)
│   │   ├── index.css          # Design system & availability styles
│   │   └── main.jsx
│   ├── vite.config.js         # Backend proxy configured
│   ├── index.html
│   └── package.json           # Frontend dependencies & scripts
│
├── backend/                   # Express REST API & MongoDB Backend
│   ├── models/
│   │   ├── Book.js            # Task 5: Book Mongoose schema
│   │   ├── Member.js          # Task 5: Member Mongoose schema
│   │   └── Borrowing.js       # Task 5: Borrowing Mongoose schema with refs & enum
│   ├── middlewares/
│   │   ├── requestLogger.js   # Task 3: [METHOD] [PATH] [TIMESTAMP]
│   │   └── errorHandler.js    # Task 3 & 5: Structured JSON error handler
│   ├── routes/
│   │   ├── books.js           # Task 3 & 5: GET /api/v1/books (MongoDB)
│   │   └── borrowings.js      # Task 3 & 5: GET & POST /api/v1/borrowings (MongoDB)
│   ├── server.js              # Server entry point
│   ├── seed.js                # Database seeder for MongoDB Compass
│   ├── demo_task5.js          # Task 5 Schema & Validation demo script
│   ├── test_endpoints.js      # Automated REST API test suite
│   └── package.json           # Backend dependencies & scripts
│
├── .env.example               # Root sample environment variables
├── .gitignore                 # Root gitignore protecting .env & node_modules
└── README.md                  # Complete documentation and execution guide
```

---

## Examination Tasks Summary

### Task 1 — React Component Architecture (4 Marks)
- `HomePage.jsx`, `BooksPage.jsx`, `BorrowPage.jsx`, and reusable `BookCard.jsx`.
- `BookCard.jsx` receives `title`, `author`, `category`, `available` via props and displays distinct visual styling:
  - Green badge and indicator for `available === true` ("Available").
  - Red badge and indicator for `available === false` ("Not Available").

### Task 2 — React Routing and State Management (4 Marks)
- Configured React Router routes: `/`, `/books`, and `/borrow`.
- Zero-reload client-side navigation using `<NavLink>` / `<Link>` in `Navbar.jsx`.
- Controlled form in `BorrowPage.jsx` using `useState` for `memberName`, `bookTitle`, `borrowDate`, `returnDate`.
- Dynamic **Live Transaction Preview** reflecting state values in real-time as the user inputs data.

### Task 3 — Express REST API + Middleware (4 Marks)
- REST Endpoints:
  - `GET /api/v1/borrowings` (200 OK)
  - `POST /api/v1/borrowings` (201 Created)
  - `GET /api/v1/books` (200 OK)
- Global `requestLogger` middleware logging `[METHOD] [PATH] [TIMESTAMP]`.
- Global structured `errorHandler` returning clean JSON error responses instead of raw error stacks.

### Task 4 — REST API Consumption in React (4 Marks)
- `BooksPage.jsx` fetches `GET /api/v1/books` asynchronously on component mount using `useEffect()`.
- Three distinct states: `data`, `loading`, and `error`.
- Renders loading spinner while fetching, retry alert if error occurs, and live book cards from API response.

### Task 5 — MongoDB + Mongoose Schema Design and Validation (4 Marks)
- **Book Schema**: `title` (required), `author` (required), `category` (required), `isbn` (unique), `available` (default `true`).
- **Member Schema**: `name` (required), `email` (required, unique), `phone`, `department` (required).
- **Borrowing Schema**: `memberId` (ref: `Member`), `bookId` (ref: `Book`), `borrowDate` (required), `returnDate` (required), `status` (enum: `['borrowed', 'returned', 'overdue']`, default: `'borrowed'`).
- Validation errors formatted into meaningful JSON responses.
- Database seeder (`npm run seed`) and schema validation test suite (`npm run demo:task5`).
