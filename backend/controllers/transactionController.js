const Transaction = require('../models/Transaction');

// GET ALL TRANSACTIONS
const getTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json(transactions);
    } catch (error) {
        res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
};

// ADD TRANSACTION
const addTransaction = async (req, res) => {
    try {
        const { text, amount, date } = req.body;

        const transaction = await Transaction.create({
            user: req.user.id,
            text,
            amount: Number(amount),
            type: 'expense',
            date: date ? new Date(date) : new Date()
        });

        res.status(201).json(transaction);
    } catch (error) {
        res.status(400).json({
            message: 'Validation Failed',
            error: error.message
        });
    }
};

// DELETE TRANSACTION
const deleteTransaction = async (req, res) => {
    try {
        const deleted = await Transaction.findByIdAndDelete(
            req.params.id
        );

        if (!deleted) {
            return res.status(404).json({
                message: 'Transaction not found'
            });
        }

        res.status(200).json({
            message: 'Transaction removed'
        });
    } catch (error) {
        res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
};

module.exports = {
    getTransactions,
    addTransaction,
    deleteTransaction
};