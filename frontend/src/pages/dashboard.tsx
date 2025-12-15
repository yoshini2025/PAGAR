import React from "react";
import { motion } from "framer-motion";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  LogOut,
  PlusCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const summary = [
    {
      title: "Total Income",
      amount: "₹45,000",
      icon: <TrendingUp className="text-green-600 w-6 h-6" />,
      bg: "from-green-100 to-green-50",
    },
    {
      title: "Total Expense",
      amount: "₹28,300",
      icon: <TrendingDown className="text-red-600 w-6 h-6" />,
      bg: "from-red-100 to-red-50",
    },
    {
      title: "Balance",
      amount: "₹16,700",
      icon: <Wallet className="text-blue-600 w-6 h-6" />,
      bg: "from-blue-100 to-blue-50",
    },
  ];

  const transactions = [
    { id: 1, title: "Grocery Shopping", type: "expense", amount: "₹1,200" },
    { id: 2, title: "Salary Credit", type: "income", amount: "₹35,000" },
    { id: 3, title: "Electric Bill", type: "expense", amount: "₹2,100" },
    { id: 4, title: "Freelance Work", type: "income", amount: "₹10,000" },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 p-6">
      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-semibold text-[#093b16]"
        >
          Expense Tracker Dashboard
        </motion.h1>

        <button
          onClick={handleLogout}
          className="bg-[#093b16] text-white px-4 py-2 rounded-xl hover:bg-[#0b4c1c] transition-all flex items-center gap-2"
        >
          <LogOut size={18} /> Logout
        </button>
      </header>

      {/* Summary Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10"
      >
        {summary.map((item, index) => (
          <div
            key={index}
            className={`p-6 rounded-2xl bg-gradient-to-br ${item.bg} shadow-lg backdrop-blur-lg border border-white/40 flex justify-between items-center`}
          >
            <div>
              <p className="text-gray-600 text-sm">{item.title}</p>
              <h2 className="text-2xl font-semibold text-[#093b16]">
                {item.amount}
              </h2>
            </div>
            <div className="bg-white p-3 rounded-full shadow">{item.icon}</div>
          </div>
        ))}
      </motion.div>

      {/* Transactions Section */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-xl border border-white/40 p-6"
      >
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-xl font-semibold text-[#093b16]">
            Recent Transactions
          </h2>
          <button className="flex items-center gap-2 bg-[#093b16] text-white px-4 py-2 rounded-xl hover:bg-[#0a4b1a] transition-all">
            <PlusCircle size={18} />
            Add Transaction
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left border-collapse">
            <thead>
              <tr className="text-[#093b16] text-sm border-b border-gray-200">
                <th className="py-3 px-4">Title</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <tr
                  key={tx.id}
                  className="border-b border-gray-100 hover:bg-green-50/40 transition-all"
                >
                  <td className="py-3 px-4">{tx.title}</td>
                  <td
                    className={`py-3 px-4 capitalize font-medium ${
                      tx.type === "income"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {tx.type}
                  </td>
                  <td className="py-3 px-4 text-right">{tx.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.section>
    </main>
  );
};

export default Dashboard;
