const mongoose = require('mongoose');

const budgetSchema = mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    limit: { type: Number, required: true },
    month: { type: String, required: true } // Format: '2026-06'
});

module.exports = mongoose.model('Budget', budgetSchema);