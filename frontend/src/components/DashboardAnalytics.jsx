import { useState } from "react";
import {
BarChart,
Bar,
XAxis,
YAxis,
CartesianGrid,
Tooltip,
ResponsiveContainer,
Cell,
} from "recharts";

const DashboardAnalytics = ({ transactions, onDelete }) => {

const totalExpense = transactions.reduce(
    (acc, curr) => acc + Number(curr.amount || 0),
    0
);

// GROUP BY DATE
const groupedData = {};

transactions.forEach((t) => {
    const rawDate = t.date || t.createdAt;

    const date = new Date(rawDate).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
    });

    if (!groupedData[date]) {
        groupedData[date] = 0;
    }

    groupedData[date] += Number(t.amount);
});

const chartData = Object.entries(groupedData).map(
    ([date, amount]) => ({
        date,
        amount,
    })
);

return (
    <div className="space-y-8">

        {/* CHART */}
        <div className="bg-white p-6 rounded-3xl border">
            <h2 className="text-xl font-bold mb-4">
                Spending by Date
            </h2>

            <ResponsiveContainer width="100%" height={250}>
                <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="amount">
                        {chartData.map((_, index) => (
                            <Cell key={index} fill="#ef4444" />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>

        {/* LIST */}
        <div className="bg-white p-6 rounded-3xl border">
            <h3 className="font-bold mb-4">
                Transactions
            </h3>

            {transactions.map((t) => (
                <div
                    key={t._id}
                    className="flex justify-between p-3 border-b"
                >
                    <div>
                        <p className="font-bold">
                            {t.text}
                        </p>

                        <p className="text-xs text-gray-500">
                            {new Date(t.date).toLocaleDateString()}
                        </p>
                    </div>

                    <div className="flex gap-3 items-center">
                        <p className="font-bold">
                            ₹{t.amount}
                        </p>

                        <button
                            onClick={() => onDelete(t._id)}
                            className="text-red-500"
                        >
                            Delete
                        </button>
                    </div>
                </div>
            ))}
        </div>

    </div>
);
};

export default DashboardAnalytics;