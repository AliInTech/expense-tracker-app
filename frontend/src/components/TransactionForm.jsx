import { useState } from 'react';
import API from '../services/api';

const TransactionForm = ({ onTransactionAdded }) => {
    const [text, setText] = useState('');
    const [amount, setAmount] = useState('');
    const [date, setDate] = useState(
        new Date().toISOString().split('T')[0]
    );
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!text.trim() || !amount) return;

        setIsLoading(true);

        try {
            await API.post('/transactions', {
                text: text.trim(),
                amount: Number(amount),
                date:date,
                type: 'expense',
            });
            await onTransactionAdded();

            setText('');
            setAmount('');
            setDate(new Date().toISOString().split('T')[0]);

            onTransactionAdded();
        } catch (err) {
            console.error(err);
            alert('Failed to add transaction');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                    Add Expense
                </h2>
                <p className="text-gray-500 text-sm mt-1">
                    Track your spending and grow your financial forest 🌱
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Expense Name
                    </label>

                    <input
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="e.g. Coffee, Groceries, Netflix"
                        className="w-full px-4 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Amount
                    </label>

                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="₹ 0.00"
                        className="w-full px-4 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Date
                    </label>

                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-4 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    />
                </div>

                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-2xl font-bold hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:hover:scale-100"
                >
                    {isLoading ? (
                        <span className="flex items-center justify-center gap-2">
                            ⏳ Saving...
                        </span>
                    ) : (
                        <span className="flex items-center justify-center gap-2">
                            ➕ Add Expense
                        </span>
                    )}
                </button>
            </form>
        </div>
    );
};

export default TransactionForm;