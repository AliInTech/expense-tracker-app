import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const LineChartAnalytics = ({ transactions }) => {
    // Group transactions by date
    const data = transactions.map(t => ({
        date: new Date(t.createdAt).toLocaleDateString(),
        amount: t.amount
    }));

    return (
        <div className="w-full bg-white p-4 rounded shadow mt-4">
            <h2 className="text-lg font-semibold">Spending Trend</h2>
            <ResponsiveContainer width="100%" aspect={2}>
                <LineChart data={data}>
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="amount" stroke="#8884d8" />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};