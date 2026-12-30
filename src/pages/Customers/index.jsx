import { useState, useEffect } from "react";
import initialCustomers from "../../data/customers";
import { Plus, X, Pencil, Trash2 } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import "./style.css";

function Customers() {
    const [customers, setCustomers] = useState(() => {
        const savedCustomers = localStorage.getItem("nexora-customers");

        return savedCustomers
            ? JSON.parse(savedCustomers)
            : initialCustomers;
    });
    const [searchParams] = useSearchParams();

    const [search, setSearch] = useState(
        searchParams.get("search") || ""
    );

    useEffect(() => {
        setSearch(searchParams.get("search") || "");
    }, [searchParams]);
    const [showForm, setShowForm] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [plan, setPlan] = useState("Basic");



    useEffect(() => {
        localStorage.setItem(
            "nexora-customers",
            JSON.stringify(customers)
        );
    }, [customers]);

    const filteredCustomers = customers.filter((customer) =>
        customer.name.toLowerCase().includes(search.toLowerCase()) ||
        customer.email.toLowerCase().includes(search.toLowerCase())
    );

    const addCustomer = (e) => {
        e.preventDefault();

        if (editingId) {
            setCustomers(
                customers.map((customer) =>
                    customer.id === editingId
                        ? { ...customer, name, email, plan }
                        : customer
                )
            );
        } else {
            const newCustomer = {
                id: Date.now(),
                name,
                email,
                plan,
                status: "Active",
            };

            setCustomers([...customers, newCustomer]);
        }

        setName("");
        setEmail("");
        setPlan("Basic");
        setEditingId(null);
        setShowForm(false);
    };

    const [editingId, setEditingId] = useState(null);

    const editCustomer = (customer) => {
        setEditingId(customer.id);
        setName(customer.name);
        setEmail(customer.email);
        setPlan(customer.plan);
        setShowForm(true);
    };

    const deleteCustomer = (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this customer?"
        );

        if (confirmed) {
            setCustomers(customers.filter((customer) => customer.id !== id));
        }
    };

    return (
        <div className="customers-page">
            <div className="customers-heading">
                <div>
                    <h2>Customers</h2>
                    <p>Manage your customers and subscriptions.</p>
                </div>

                <button
                    className="add-customer"
                    onClick={() => setShowForm(true)}
                >
                    <Plus size={18} />
                    Add Customer
                </button>
            </div>

            {showForm && (
                <div className="customer-modal">
                    <form className="customer-form" onSubmit={addCustomer}>
                        <div className="modal-heading">
                            <h3>{editingId ? "Edit Customer" : "Add New Customer"}</h3>

                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <label>Full Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter customer name"
                            required
                        />

                        <label>Email Address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter email"
                            required
                        />

                        <label>Subscription Plan</label>
                        <select
                            value={plan}
                            onChange={(e) => setPlan(e.target.value)}
                        >
                            <option>Basic</option>
                            <option>Premium</option>
                        </select>

                        <button type="submit" className="save-customer">
                            {editingId ? "Save Changes" : "Add Customer"}
                        </button>
                    </form>
                </div>
            )}

            <div className="customers-table-box">
                <div className="table-top">
                    <h3>All Customers</h3>

                    <input
                        type="text"
                        placeholder="Search customers..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="table-scroll">
                    <table className="customers-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Plan</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredCustomers.map((customer) => (
                                <tr key={customer.id}>
                                    <td>{customer.name}</td>
                                    <td>{customer.email}</td>
                                    <td>{customer.plan}</td>
                                    <td>
                                        <span className={`status ${customer.status.toLowerCase()}`}>
                                            {customer.status}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="customer-actions">
                                            <button onClick={() => editCustomer(customer)}>
                                                <Pencil size={16} />
                                            </button>

                                            <button onClick={() => deleteCustomer(customer.id)}>
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {filteredCustomers.length === 0 && (
                                <tr>
                                    <td colSpan="5">No customers found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default Customers;