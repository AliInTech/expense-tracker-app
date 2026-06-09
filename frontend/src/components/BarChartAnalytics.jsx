import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const BarChartAnalytics = ({ transactions }) => {
    // Mapping data and ensuring amount is a number
    const data = transactions
        .filter(t => t.type === 'expense')
        .map(t => ({ name: t.text, amount: Number(t.amount) }));

    return (
        <div className="w-full bg-white p-4 rounded shadow">
            <h2 className="text-lg font-semibold mb-2">Expense Breakdown</h2>
            <ResponsiveContainer width="100%" aspect={1.5}>
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="amount" fill="#8884d8" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};
export default BarChartAnalytics;