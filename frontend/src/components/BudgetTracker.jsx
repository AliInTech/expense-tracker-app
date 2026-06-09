const BudgetTracker = ({ totalSpent, limit, currency }) => {
    const percentage = limit > 0 ? Math.min((totalSpent / limit) * 100, 100) : 0;
    const isOverBudget = totalSpent > limit;

    return (
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 mb-6">
            <h3 className="text-lg font-bold text-gray-700">Monthly Budget</h3>
            <div className="flex justify-between mt-4 mb-2 text-sm">
                <span className="font-medium text-gray-500">Spent: {currency}{totalSpent.toFixed(2)}</span>
                <span className="font-bold text-gray-900">Limit: {currency}{limit}</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-4 overflow-hidden">
                <div 
                    className={`h-full transition-all duration-500 ${isOverBudget ? 'bg-red-500' : 'bg-green-500'}`}
                    style={{ width: `${percentage}%` }}
                />
            </div>
            {isOverBudget && <p className="text-red-500 text-xs mt-2 font-semibold">⚠️ Over budget!</p>}
        </div>
    );
};
export default BudgetTracker;