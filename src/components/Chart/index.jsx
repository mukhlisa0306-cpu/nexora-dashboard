
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

import "./style.css";

const data = [
    { month: "Jan", revenue: 1200 },
    { month: "Feb", revenue: 1800 },
    { month: "Mar", revenue: 1500 },
    { month: "Apr", revenue: 2500 },
    { month: "May", revenue: 2200 },
    { month: "Jun", revenue: 3200 },
    { month: "Jul", revenue: 2800 },
    { month: "Aug", revenue: 4000 },
    { month: "Sep", revenue: 3500 },
    { month: "Oct", revenue: 4800 },
    { month: "Nov", revenue: 4300 },
    { month: "Dec", revenue: 5500 },
];

function Chart() {
    return (
        <div className="chart-container">
            <div className="chart-header">
                <div>
                    <h3>Revenue Overview</h3>
                    <p>Monthly revenue statistics</p>
                </div>

                <select>
                    <option>2026</option>
                    <option>2025</option>
                </select>
            </div>

            <div className="chart">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient
                                id="revenueGradient"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop offset="0%" stopColor="#7047EB" stopOpacity={0.5} />
                                <stop offset="100%" stopColor="#7047EB" stopOpacity={0} />
                            </linearGradient>
                        </defs>

                        <CartesianGrid stroke="#293650" strokeDasharray="3 3" />

                        <XAxis
                            dataKey="month"
                            stroke="#8490A8"
                            tickLine={false}
                        />

                        <YAxis
                            stroke="#8490A8"
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => `$${value / 1000}k`}
                        />

                        <Tooltip
                            contentStyle={{
                                background: "#1B2740",
                                border: "1px solid #35425D",
                                borderRadius: "10px",
                                color: "#FFFFFF",
                            }}
                            formatter={(value) => [`$${value.toLocaleString()}`, "Revenue"]}
                        />

                        <Area
                            type="monotone"
                            dataKey="revenue"
                            stroke="#7047EB"
                            strokeWidth={3}
                            fill="url(#revenueGradient)"
                            activeDot={{ r: 7, strokeWidth: 0 }}
                            dot={false}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

export default Chart;
