
import StatCard from "../../components/StatCard";
import Chart from "../../components/Chart";
import {
    DollarSign,
    Users,
    CreditCard,
    TrendingUp,
} from "lucide-react";

function Dashboard() {
    return (
        <>
            <section className="stats-grid">
                <StatCard
                    title="Total Revenue"
                    value="$24,500"
                    change="+12.5%"
                    icon={<DollarSign size={21} />}
                    color="purple"
                />

                <StatCard
                    title="Total Users"
                    value="1,250"
                    change="+8.2%"
                    icon={<Users size={21} />}
                    color="blue"
                />

                <StatCard
                    title="Subscriptions"
                    value="850"
                    change="+15.3%"
                    icon={<CreditCard size={21} />}
                    color="green"
                />

                <StatCard
                    title="Conversion Rate"
                    value="4.8%"
                    change="+2.4%"
                    icon={<TrendingUp size={21} />}
                    color="orange"
                />
            </section>

            <Chart />
        </>
    );
}

export default Dashboard;
