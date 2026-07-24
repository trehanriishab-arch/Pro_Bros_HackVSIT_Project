import { useState } from "react";
import SideBar from "../components/SideBar";
import TopBar from "../components/TopBar";
import InvestmentCard from "../components/InvestmentCard";
import SIPCalculator from "../components/SIPCalculator";

function Investments() {
  const [search, setSearch] = useState("");
  const [riskFilter, setRiskFilter] = useState("All");

  const investments = [
    {
      name: "Nifty 50 Index Fund",
      type: "Mutual Fund",
      risk: "Low",
      returns: "12%",
      min: "₹500",
      rating: "4.9 ⭐",
    },
    {
      name: "Reliance Industries",
      type: "Stock",
      risk: "Medium",
      returns: "16%",
      min: "₹2,900",
      rating: "4.8 ⭐",
    },
    {
      name: "Tata Consultancy Services",
      type: "Stock",
      risk: "Low",
      returns: "14%",
      min: "₹3,800",
      rating: "4.9 ⭐",
    },
    {
      name: "Gold ETF",
      type: "ETF",
      risk: "Low",
      returns: "10%",
      min: "₹100",
      rating: "4.7 ⭐",
    },
    {
      name: "Small Cap Growth Fund",
      type: "Mutual Fund",
      risk: "High",
      returns: "22%",
      min: "₹1000",
      rating: "4.6 ⭐",
    },
    {
      name: "Bitcoin",
      type: "Crypto",
      risk: "High",
      returns: "30%",
      min: "₹500",
      rating: "4.5 ⭐",
    },
  ];

  const filtered = investments.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.type.toLowerCase().includes(search.toLowerCase());

    const matchesRisk =
      riskFilter === "All" || item.risk === riskFilter;

    return matchesSearch && matchesRisk;
  });

  return (
    <div className="flex min-h-screen bg-slate-100">
      <SideBar />

      <div className="flex-1">
        <TopBar />

        <div className="p-8">

          <h1 className="text-3xl font-bold text-slate-800">
            Investment Assistant
          </h1>

          <p className="text-slate-500 mt-2 mb-8">
            Grow your money with AI-powered investment suggestions.
          </p>

          {/* Portfolio Overview */}

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-10">

            <div className="bg-white rounded-xl shadow p-5">
              <p className="text-slate-500">Portfolio Value</p>
              <h2 className="text-3xl font-bold mt-2">₹2,48,500</h2>
            </div>

            <div className="bg-white rounded-xl shadow p-5">
              <p className="text-slate-500">Today's Gain</p>
              <h2 className="text-3xl font-bold text-green-600 mt-2">
                +₹1,245
              </h2>
            </div>

            <div className="bg-white rounded-xl shadow p-5">
              <p className="text-slate-500">Monthly Return</p>
              <h2 className="text-3xl font-bold mt-2">
                14.2%
              </h2>
            </div>

            <div className="bg-white rounded-xl shadow p-5">
              <p className="text-slate-500">Risk Profile</p>
              <h2 className="text-3xl font-bold text-blue-600 mt-2">
                Medium
              </h2>
            </div>

          </div>

          {/* Search */}

          <input
            type="text"
            placeholder="Search investments..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border p-4 mb-6"
          />

          {/* Risk Filter */}

          <div className="flex gap-3 flex-wrap mb-8">

            {["All", "Low", "Medium", "High"].map((risk) => (

              <button
                key={risk}
                onClick={() => setRiskFilter(risk)}
                className={`px-5 py-2 rounded-full transition ${
                  riskFilter === risk
                    ? "bg-emerald-600 text-white"
                    : "bg-white border"
                }`}
              >
                {risk}
              </button>

            ))}

          </div>

          {/* Investment Cards */}

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

            {filtered.map((investment, index) => (

              <InvestmentCard
                key={index}
                investment={investment}
              />

            ))}

          </div>

          {/* AI Advisor */}

          <div className="bg-white rounded-xl shadow p-6 mt-12">

            <h2 className="text-2xl font-bold mb-4">
              🤖 AI Investment Advisor
            </h2>

            <div className="space-y-4">

              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                Diversify across Mutual Funds, ETFs and Blue-chip Stocks.
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                Increase your SIP by ₹1000/month to reach your financial goals faster.
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                Keep high-risk investments below 20% of your total portfolio.
              </div>

            </div>

          </div>

          {/* Watchlist */}

          <div className="bg-white rounded-xl shadow p-6 mt-10">

            <h2 className="text-2xl font-bold mb-5">
              👀 Watchlist
            </h2>

            <div className="grid md:grid-cols-2 xl:grid-cols-5 gap-4">

              {[
                "Reliance",
                "TCS",
                "Infosys",
                "Gold ETF",
                "Nifty 50",
              ].map((item) => (

                <div
                  key={item}
                  className="border rounded-lg p-4 text-center hover:bg-slate-50 transition"
                >
                  {item}
                </div>

              ))}

            </div>

          </div>

          {/* SIP Calculator */}

          <SIPCalculator />

        </div>
      </div>
    </div>
  );
}

export default Investments;