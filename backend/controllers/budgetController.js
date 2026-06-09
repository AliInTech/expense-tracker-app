exports.getBudgetStatus = async (req, res) => {
    try {
        const currentMonth = new Date().toISOString().slice(0, 7);
        
        // Fetch budget for the month
        const budget = await Budget.findOne({ user: req.user.id, month: currentMonth });
        
        // Aggregate total expenses for the month
        const expenses = await Transaction.aggregate([
            { $match: { user: req.user.id, date: { $gte: new Date(currentMonth + '-01') } } },
            { $group: { _id: null, total: { $sum: "$amount" } } }
        ]);

        const totalSpent = expenses.length > 0 ? expenses[0].total : 0;
        const limit = budget ? budget.limit : 0;

        res.json({ totalSpent, limit, remaining: limit - totalSpent });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};