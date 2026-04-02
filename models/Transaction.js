const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  amount: Number,
  type: {
    type: String,
    enum: ['income', 'expense']
  },
  category: String,
  date: {
    type: Date,
    default: Date.now
  },
  note: String,
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, { timestamps: true });

module.exports = mongoose.model('Transaction', transactionSchema);