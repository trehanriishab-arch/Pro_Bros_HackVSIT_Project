import { useState } from "react";

function SIPCalculator() {
  const [monthly, setMonthly] = useState(5000);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(10);

  const monthlyRate = rate / 12 / 100;
  const months = years * 12;

  const maturity =
    monthlyRate === 0
      ? monthly * months
      : monthly *
        (((Math.pow(1 + monthlyRate, months) - 1) *
          (1 + monthlyRate)) /
          monthlyRate);

  const invested = monthly * months;

  const wealth = maturity - invested;

  return (
    <div className="bg-white rounded-2xl shadow p-6 mt-8">

      <h2 className="text-2xl font-bold mb-6">
        📈 SIP Calculator
      </h2>

      <div className="grid md:grid-cols-3 gap-5">

        <div>

          <label className="font-semibold">
            Monthly Investment (₹)
          </label>

          <input
            type="number"
            value={monthly}
            onChange={(e) =>
              setMonthly(Number(e.target.value))
            }
            className="border rounded-lg w-full p-3 mt-2"
          />

        </div>

        <div>

          <label className="font-semibold">
            Expected Return (%)
          </label>

          <input
            type="number"
            value={rate}
            onChange={(e) =>
              setRate(Number(e.target.value))
            }
            className="border rounded-lg w-full p-3 mt-2"
          />

        </div>

        <div>

          <label className="font-semibold">
            Investment Years
          </label>

          <input
            type="number"
            value={years}
            onChange={(e) =>
              setYears(Number(e.target.value))
            }
            className="border rounded-lg w-full p-3 mt-2"
          />

        </div>

      </div>

      <div className="grid md:grid-cols-3 gap-5 mt-8">

        <div className="bg-slate-100 rounded-xl p-5">

          <p className="text-slate-500">
            Total Invested
          </p>

          <h2 className="text-2xl font-bold">
            ₹{invested.toLocaleString()}
          </h2>

        </div>

        <div className="bg-green-100 rounded-xl p-5">

          <p className="text-green-700">
            Estimated Returns
          </p>

          <h2 className="text-2xl font-bold text-green-700">
            ₹{wealth.toFixed(0).toLocaleString()}
          </h2>

        </div>

        <div className="bg-blue-100 rounded-xl p-5">

          <p className="text-blue-700">
            Maturity Amount
          </p>

          <h2 className="text-2xl font-bold text-blue-700">
            ₹{maturity.toFixed(0).toLocaleString()}
          </h2>

        </div>

      </div>

    </div>
  );
}

export default SIPCalculator;