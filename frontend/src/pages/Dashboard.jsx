import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import DashboardAnalytics from '../components/DashboardAnalytics';
import TransactionForm from '../components/TransactionForm';

const Dashboard = () => {
    const navigate = useNavigate();

    const [transactions, setTransactions] = useState([]);
    const [salary, setSalary] = useState(
        () => localStorage.getItem('salary') || 5000
    );
    const [currency, setCurrency] = useState(
        () => localStorage.getItem('currency') || '₹'
    );
    const [dailyLimit, setDailyLimit] = useState(
        () => localStorage.getItem('dailyLimit') || 1000
    );

    const [showRobot, setShowRobot] = useState(false);

    useEffect(() => {
        localStorage.setItem('salary', salary);
        localStorage.setItem('currency', currency);
        localStorage.setItem('dailyLimit', dailyLimit);
    }, [salary, currency, dailyLimit]);

    const fetchTransactions = async () => {
        try {
            const { data } = await API.get('/transactions');
            setTransactions([...data]); // ;
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchTransactions();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    // TOTAL SPENT
    const totalSpent = transactions.reduce(
        (acc, curr) => acc + Number(curr.amount),
        0
    );

    const remaining = salary - totalSpent;

    // TODAY SPENT (IMPORTANT)
    const today = new Date().toLocaleDateString('en-CA'); // "2026-06-09" in local time

    const todaySpent = transactions
    .filter((t) => {
        const txDate = new Date(t.date).toLocaleDateString('en-CA');
        return txDate === today;
    })
    .reduce((sum, t) => sum + Number(t.amount), 0);

    // ROBOT ALERT
    useEffect(() => {
        if (todaySpent > dailyLimit) {
            setShowRobot(true);
        }
    }, [todaySpent, dailyLimit]);

    return (
        <div className="p-8 max-w-5xl mx-auto bg-gray-50 min-h-screen">

            {/* HEADER */}
            <div className="flex justify-between items-center mb-8 bg-white p-5 rounded-3xl border shadow-sm">
                <div>
                    <h1 className="text-3xl font-extrabold">
                        Expense Dashboard
                    </h1>

                    <p className="text-gray-500">
                        Track your daily spending smartly
                    </p>
                </div>

                <button
                    onClick={handleLogout}
                    className="bg-red-50 text-red-600 px-6 py-2 rounded-xl font-bold hover:bg-red-100"
                >
                    Logout
                </button>
            </div>

            {/* STATS */}
            <div className="grid md:grid-cols-4 gap-6 mb-8">

                <div className="bg-white p-6 rounded-3xl border">
                    <label className="text-xs font-bold text-gray-400 uppercase">
                        Monthly Salary
                    </label>
                    <input
                        type="number"
                        value={salary}
                        onChange={(e) =>
                            setSalary(Number(e.target.value))
                        }
                        className="text-2xl font-black w-full outline-none"
                    />
                </div>

                <div className="bg-white p-6 rounded-3xl border">
                    <label className="text-xs font-bold text-gray-400 uppercase">
                        Daily Limit
                    </label>
                    <input
                        type="number"
                        value={dailyLimit}
                        onChange={(e) =>
                            setDailyLimit(Number(e.target.value))
                        }
                        className="text-2xl font-black w-full outline-none"
                    />
                </div>

                <div className="bg-white p-6 rounded-3xl border">
                    <label className="text-xs font-bold text-gray-400 uppercase">
                        Today Spent
                    </label>
                    <p className="text-2xl font-black text-blue-600">
                        {currency}{todaySpent.toFixed(2)}
                    </p>
                </div>

                <div
                    className={`p-6 rounded-3xl text-white ${
                        remaining < 0
                            ? 'bg-red-600'
                            : 'bg-green-600'
                    }`}
                >
                    <label className="text-xs font-bold uppercase">
                        Money Left
                    </label>
                    <p className="text-2xl font-black">
                        {currency}{remaining.toFixed(2)}
                    </p>
                </div>
            </div>

            {/* FORM */}
            <div className="bg-white p-8 rounded-3xl border mb-8">
                <TransactionForm
                    onTransactionAdded={fetchTransactions}
                />
            </div>

            {/* CHART + LIST */}
            <DashboardAnalytics
                transactions={transactions}
                onDelete={async (id) => {
                    await API.delete(`/transactions/${id}`);
                    fetchTransactions();
                }}
            />

            {/* ROBOT POPUP */}
            {showRobot && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white p-8 rounded-3xl text-center w-96">
                        <div className="text-6xl mb-3">🤖</div>

                        <h2 className="text-xl font-bold text-red-500">
                            Daily Limit Exceeded
                        </h2>

                        <p className="mt-3">
                            Today: ₹{todaySpent.toFixed(2)}
                        </p>

                        <p>
                            Limit: ₹{dailyLimit}
                        </p>

                        <button
                            onClick={() => setShowRobot(false)}
                            className="mt-5 bg-red-500 text-white px-5 py-2 rounded-xl"
                        >
                            OK
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;