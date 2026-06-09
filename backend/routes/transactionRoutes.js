const express = require('express');
const router = express.Router();

const {
    getTransactions,
    addTransaction,
    deleteTransaction
} = require('../controllers/transactionController');

const { protect } = require('../middleware/authMiddleware');

// GET + POST
router.route('/')
    .get(protect, getTransactions)
    .post(protect, addTransaction);

// DELETE (FIXED ROUTE)
router.route('/:id')
    .delete(protect, deleteTransaction);

module.exports = router;