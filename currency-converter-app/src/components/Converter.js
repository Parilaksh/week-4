import { useEffect, useState, useMemo } from "react";
import axios from "axios";

function Converter() {
  const [rates, setRates] = useState({});
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [amount, setAmount] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch API
  useEffect(() => {
    setLoading(true);
    axios
      .get(`https://api.exchangerate-api.com/v4/latest/${from}`)
      .then((res) => {
        setRates(res.data.rates);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch data");
        setLoading(false);
      });
  }, [from]);

  // Optimized calculation
  const convertedAmount = useMemo(() => {
    if (!rates[to]) return 0;
    return (amount * rates[to]).toFixed(2);
  }, [amount, rates, to]);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <div className="converter">
      <div className="row">
        <select value={from} onChange={(e) => setFrom(e.target.value)}>
          {Object.keys(rates).map((cur) => (
            <option key={cur}>{cur}</option>
          ))}
        </select>

        <select value={to} onChange={(e) => setTo(e.target.value)}>
          {Object.keys(rates).map((cur) => (
            <option key={cur}>{cur}</option>
          ))}
        </select>
      </div>

      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <h2>{amount} {from} = {convertedAmount} {to}</h2>
      <p>Rate: 1 {from} = {rates[to]} {to}</p>
    </div>
  );
}

export default Converter;