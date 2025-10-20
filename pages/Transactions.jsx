import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://192.168.110.72:8000/api/transactions/')
         .then(res => setTransactions(res.data));
  }, []);

  return (
    <div className="container py-4 bg-white min-vh-100 d-flex flex-column justify-content-between">
      <div>
        <button onClick={() => navigate('/home')} className="btn btn-link text-dark mb-3">←</button>
        <h2 className="fw-bold mb-1">Transactions</h2>
        <p className="text-muted small">June 2025</p>

        <ul className="list-group mb-5">
          {transactions.map((t, i) => (
            <li key={i} className="list-group-item d-flex justify-content-between">
              <span>{t.category}</span>
              <span>${parseFloat(t.amount).toFixed(2)}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* ✅ Bottom Nav */}
      <div className="d-flex justify-content-around py-3 border-top">
        <button onClick={() => navigate('/home')} className="btn btn-light">🏠</button>
        <button onClick={() => navigate('/add-income')} className="btn btn-light">➕</button>
        <button onClick={() => navigate('/transactions')} className="btn btn-light">⚙️</button>
      </div>
    </div>
  );
}
// This code defines a Transactions component that fetches transaction data from an API and displays it in a list format. It includes navigation buttons for home, adding income, and viewing transactions.