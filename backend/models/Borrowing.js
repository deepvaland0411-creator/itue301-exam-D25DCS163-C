const mongoose = require('mongoose');

const borrowingSchema = new mongoose.Schema(
  {
    memberId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Member',
      required: [true, 'Member reference (memberId) is required']
    },
    bookId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Book',
      required: [true, 'Book reference (bookId) is required']
    },
    borrowDate: {
      type: Date,
      required: [true, 'Borrow date is required'],
      default: Date.now
    },
    returnDate: {
      type: Date,
      required: [true, 'Return date is required']
    },
    status: {
      type: String,
      enum: {
        values: ['borrowed', 'returned', 'overdue'],
        message: 'Invalid borrowing status "{VALUE}". Status must be one of: borrowed, returned, overdue.'
      },
      default: 'borrowed'
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Borrowing', borrowingSchema);
