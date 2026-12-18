import { useState } from "react";
import "./App.css";

const App = () => {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [tenure, setTenure] = useState("");
  const [error, setError] = useState("");
  const [emi, setEmi] = useState(null);
  const [totalInterest, setTotalInterest] = useState(null);

  const handleCalculate = () => {
    if (
      amount === "" ||
      rate === "" ||
      tenure === "" ||
      Number(amount) <= 0 ||
      Number(rate) < 0 ||
      Number(tenure) <= 0
    ) 
    {setError("Please enter valid loan details.");
      setEmi(null);
      setTotalInterest(null);
      return;
    }
    setError("");

    const principal = Number(amount);
    const monthlyRate = Number(rate) / 12 / 100;
    const months = Number(tenure) * 12;
    const calculatedEmi =
      monthlyRate === 0
        ? principal / months
        : (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);

    const interest = calculatedEmi * months - principal;

    setEmi(calculatedEmi);
    setTotalInterest(interest);
  };

  return (
    <div className="container">
      <div className="calculator-card">
        <h1 className="title">Loan EMI Calculator</h1>

        <p className="caption">
          Calculate your monthly loan payments easily.
        </p>

        <div className="inputs">
          <label>Loan Amount (₹)</label>
          <input
            type="number"
            placeholder="Enter loan amount"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />
        </div>

        <div className="inputs">
          <label>Interest Rate (%)</label>
          <input
            type="number"
            placeholder="Enter annual interest rate"
            value={rate}
            onChange={(event) => setRate(event.target.value)}
          />
        </div>

        <div className="inputs">
          <label>Loan Tenure (Years)</label>
          <input
            type="number"
            placeholder="Enter loan tenure"
            value={tenure}
            onChange={(event) => setTenure(event.target.value)}
          />
        </div>

        <button className="calculate" onClick={handleCalculate}>
          Calculate EMI
        </button>

        {error && <p className="error-message">{error}</p>}

        {emi !== null && (
          <div className="result-container">
            <div className="result-card highlight">
              <p>Monthly EMI</p>
              <h2>₹{emi.toFixed(2)}</h2>
            </div>

            <div className="result-card">
              <p>Total Interest</p>
              <h2>₹{totalInterest.toFixed(2)}</h2>
            </div>

            <div className="result-card">
              <p>Total Payment</p>
              <h2>
                ₹{(emi * Number(tenure) * 12).toFixed(2)}
              </h2>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
