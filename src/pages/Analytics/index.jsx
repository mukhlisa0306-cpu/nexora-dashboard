import {
    AreaChart,
    Area,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

import {
    Users,
    Eye,
    MousePointerClick,
    TrendingUp,
} from "lucide-react";

import "./style.css";

const revenueData = [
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

const trafficData = [
    { source: "Direct", visitors: 4200 },
    { source: "Social", visitors: 3100 },
    { source: "Search", visitors: 5200 },
    { source: "Referral", visitors: 2100 },
];

function Analytics() {
    return (
        <div className="analytics-page">
            <div className="analytics-heading">
                <div>
                    <h2>Analytics</h2>
                    <p>Track your business performance.</p>
                </div>

                <select>
                    <option>Last 12 Months</option>
                    <option>Last 6 Months</option>
                    <option>Last 30 Days</option>
                </select>
            </div>

            <div className="analytics-stats">
                <div className="analytics-stat">
                    <div className="analytics-stat-top">
                        <p>Total Visitors</p>
                        <Users />
                    </div>
                    <h2>24,850</h2>
                    <span>+18.2% this month</span>
                </div>

                <div className="analytics-stat">
                    <div className="analytics-stat-top">
                        <p>Page Views</p>
                        <Eye />
                    </div>
                    <h2>86,420</h2>
                    <span>+12.4% this month</span>
                </div>

                <div className="analytics-stat">
                    <div className="analytics-stat-top">
                        <p>Clicks</p>
                        <MousePointerClick />
                    </div>
                    <h2>12,640</h2>
                    <span>+9.8% this month</span>
                </div>

                <div className="analytics-stat">
                    <div className="analytics-stat-top">
                        <p>Conversion Rate</p>
                        <TrendingUp />
                    </div>
                    <h2>4.8%</h2>
                    <span>+2.4% this month</span>
                </div>
            </div>

            <div className="analytics-charts">
                <div className="analytics-chart-box">
                    <h3>Revenue Analytics</h3>
                    <p>Monthly revenue performance</p>

                    <div className="analytics-chart">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={revenueData}>
                                <defs>
                                    <linearGradient id="analyticsGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#7047EB" stopOpacity={0.5} />
                                        <stop offset="100%" stopColor="#7047EB" stopOpacity={0} />
                                    </linearGradient>
                                </defs>

                                <CartesianGrid stroke="#293650" strokeDasharray="3 3" />
                                <XAxis dataKey="month" stroke="#8490A8" />
                                <YAxis stroke="#8490A8" />
                                <Tooltip />
                                <Area
                                    type="monotone"
                                    dataKey="revenue"
                                    stroke="#7047EB"
                                    fill="url(#analyticsGradient)"
                                    strokeWidth={3}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="analytics-chart-box">
                    <h3>Traffic Sources</h3>
                    <p>Where your visitors come from</p>

                    <div className="analytics-chart">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={trafficData}>
                                <CartesianGrid stroke="#293650" strokeDasharray="3 3" />
                                <XAxis dataKey="source" stroke="#8490A8" />
                                <YAxis stroke="#8490A8" />
                                <Tooltip />
                                <Bar dataKey="visitors" fill="#2879F5" radius={[6, 6, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Analytics;