import React from 'react';
import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const SeverityChart = ({ data }) => {
    return (
        <div className="h-64 w-full bg-white dark:bg-gray-800 rounded-lg shadow p-4">
            <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4">Severity Breakdown</h3>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={data}
                    layout="vertical"
                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis dataKey="name" type="category" width={80} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="value" isAnimationActive={false}>
                        {data.map((entry, index) => {
                            let color = '#3b82f6'; // Default blue
                            const name = entry.name.toLowerCase();
                            if (name === 'critical') color = '#ef4444'; // Red
                            else if (name === 'serious') color = '#f59e0b'; // Orange
                            else if (name === 'moderate') color = '#fbbf24'; // Yellow
                            else if (name === 'minor') color = '#10b981'; // Green
                            return <Cell key={`cell-${index}`} fill={color} />;
                        })}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default SeverityChart;
