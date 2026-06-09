const mongoose = require('mongoose');

const transactionSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
    text: {
        type: String,
        required: [true, 'Please add a description'],
        trim: true,
    },
    amount: {
        type: Number,
        required: [true, 'Please add the amount'],
    },
    // We hardcode the type to 'expense' by default
    type: {
        type: String,
        default: 'expense',
    },
    date: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Transaction', transactionSchema);