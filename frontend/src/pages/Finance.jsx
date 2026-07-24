import { useMemo, useState, useEffect } from "react";

import SideBar from "../components/SideBar";
import TopBar from "../components/TopBar";

import { useAuth } from "../context/AuthContext";
import { updateUser } from "../utils/storage";

function Finance() {
  const { user, refreshUser } = useAuth();
  const [transactions, setTransactions] = useState([]);


  const [form, setForm] = useState({
    type: "Expense",
    title: "",
    category: "",
    amount: "",
    date: "",
  });

  useEffect(() => {
  if (user) {
    setTransactions(user.finance?.transactions || []);
  }
}, [user]);

  const summary = useMemo(() => {
    const income = transactions
      .filter((item) => item.type === "Income")
      .reduce((sum, item) => sum + item.amount, 0);

    const expense = transactions
      .filter((item) => item.type === "Expense")
      .reduce((sum, item) => sum + item.amount, 0);

    return {
      income,
      expense,
      savings: income - expense,
      sustainability: 86,
    };
  }, [transactions]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.name === "amount"
          ? Number(e.target.value)
          : e.target.value,
    });
  };

  const addTransaction = () => {
  if (
    !form.title ||
    !form.category ||
    !form.amount ||
    !form.date
  ) {
    alert("Please fill all fields.");
    return;
  }

  const updatedTransactions = [
    {
      id: Date.now(),
      ...form,
    },
    ...transactions,
  ];

  setTransactions(updatedTransactions);

  const updatedUser = {
    ...user,
    finance: {
      transactions: updatedTransactions,
    },
  };

  updateUser(user.email, updatedUser);
  refreshUser();

  setForm({
    type: "Expense",
    title: "",
    category: "",
    amount: "",
    date: "",
  });
};
if (!user) {
  return (
    <div className="flex items-center justify-center h-screen text-2xl">
      Loading...
    </div>
  );
}

  return (
    <div className="flex min-h-screen bg-slate-100">
      <SideBar />

      <div className="flex-1">
        <TopBar />

        <div className="p-8">
                    <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-slate-800">
                Finance Dashboard
              </h1>

              <p className="text-slate-500 mt-2">
                Track your income, expenses and savings in one place.
              </p>
            </div>

            <button
              onClick={addTransaction}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 rounded-lg font-medium"
            >
              Add Transaction
            </button>
          </div>

          {/* Summary Cards */}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">

            <div className="bg-white rounded-xl shadow-sm p-6">
               <p className="text-slate-500 text-sm">
                Transactions
               </p>

               <h2 className="text-3xl font-bold mt-3 text-green-600">
                 {transactions.length}
               </h2>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <p className="text-slate-500 text-sm">Expenses</p>

              <h2 className="text-3xl font-bold mt-3 text-red-500">
                ₹{summary.expense.toLocaleString()}
              </h2>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <p className="text-slate-500 text-sm">Savings</p>

              <h2 className="text-3xl font-bold mt-3 text-blue-600">
                ₹{summary.savings.toLocaleString()}
              </h2>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <p className="text-slate-500 text-sm">
                ESG Score
              </p>

              <h2 className="text-3xl font-bold mt-3 text-green-600">
                {summary.sustainability}/100
              </h2>
            </div>

          </div>

          {/* Add Transaction Form */}

          <div className="bg-white rounded-xl shadow-sm p-6 mb-10">

            <h2 className="text-xl font-semibold mb-6">
              Add New Transaction
            </h2>

            <div className="grid md:grid-cols-5 gap-4">

              <select
                name="type"
                value={form.type}
                onChange={handleChange}
                className="border rounded-lg p-3"
              >
                <option>Expense</option>
                <option>Income</option>
              </select>

              <input
                type="text"
                name="title"
                placeholder="Title"
                value={form.title}
                onChange={handleChange}
                className="border rounded-lg p-3"
              />

                <input
                  type="text"
                  name="category"
                  placeholder="Category"
                  value={form.category}
                  onChange={handleChange}
                  className="border rounded-lg p-3"
                />
                              <input
                  type="number"
                  name="amount"
                  placeholder="Amount"
                  value={form.amount}
                  onChange={handleChange}
                  className="border rounded-lg p-3"
                />

                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  className="border rounded-lg p-3"
                />

              </div>

            </div>

            {/* Budget & Savings */}

            <div className="grid lg:grid-cols-2 gap-6 mb-10">

              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-semibold mb-5">
                  Monthly Budget
                </h2>

                <div className="space-y-4">

                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Budget Used</span>
                      <span>68%</span>
                    </div>

                    <div className="w-full bg-slate-200 rounded-full h-3">
                      <div className="bg-red-500 h-3 rounded-full w-[68%]"></div>
                    </div>
                  </div>

                  <div className="text-sm text-slate-500">
                    ₹68,000 spent from a monthly budget of ₹1,00,000.
                  </div>

                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-semibold mb-5">
                  Savings Goal
                </h2>

                <div className="space-y-4">

                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Goal Progress</span>
                      <span>74%</span>
                    </div>

                    <div className="w-full bg-slate-200 rounded-full h-3">
                      <div className="bg-emerald-500 h-3 rounded-full w-[74%]"></div>
                    </div>
                  </div>

                  <div className="text-sm text-slate-500">
                    ₹74,000 saved out of ₹1,00,000 target.
                  </div>

                </div>
              </div>

            </div>

            {/* AI Insights */}

            <div className="bg-white rounded-xl shadow-sm p-6 mb-10">

              <h2 className="text-xl font-semibold mb-5">
                AI Finance Insights
              </h2>

              <div className="space-y-4">

                <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-4">
                  ✅ Great job! Your savings rate is higher than last month.
                </div>

                <div className="rounded-lg bg-yellow-50 border border-yellow-200 p-4">
                  ⚠ Entertainment spending increased by 18%.
                </div>

                <div className="rounded-lg bg-blue-50 border border-blue-200 p-4">
                  💡 Investing ₹5,000 monthly could significantly grow your wealth.
                </div>

              </div>

            </div>
                      {/* Transactions Table */}

            <div className="bg-white rounded-xl shadow-sm p-6">

              <div className="flex items-center justify-between mb-6">

                <h2 className="text-xl font-semibold">
                  Recent Transactions
                </h2>

                <span className="text-sm text-slate-500">
                  {transactions.length} Transactions
                </span>

              </div>

              <div className="overflow-x-auto">

                <table className="w-full">

                  <thead>

                    <tr className="border-b">

                      <th className="text-left py-3">Title</th>
                      <th className="text-left py-3">Category</th>
                      <th className="text-left py-3">Type</th>
                      <th className="text-left py-3">Amount</th>
                      <th className="text-left py-3">Date</th>

                    </tr>

                  </thead>

                  <tbody>

                    {transactions.map((item) => (

                      <tr
                        key={item.id}
                        className="border-b hover:bg-slate-50 transition"
                      >

                        <td className="py-4 font-medium">
                          {item.title}
                        </td>

                        <td className="py-4 text-slate-600">
                          {item.category}
                        </td>

                        <td className="py-4">

                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              item.type === "Income"
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-red-100 text-red-700"
                            }`}
                          >
                            {item.type}
                          </span>

                        </td>

                        <td
                          className={`py-4 font-semibold ${
                            item.type === "Income"
                              ? "text-emerald-600"
                              : "text-red-500"
                          }`}
                        >
                          ₹{item.amount.toLocaleString()}
                        </td>

                        <td className="py-4 text-slate-500">
                          {item.date}
                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            </div>

          </div>
        </div>
      </div>
    );
  }

  export default Finance;