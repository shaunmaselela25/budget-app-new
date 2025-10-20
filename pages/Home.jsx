import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const [transactions, setTransactions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://192.168.110.72:8000/api/transactions/')
         .then(res => setTransactions(res.data));
  }, []);

  const income = transactions.filter(t => t.type === 'income');
  const expenses = transactions.filter(t => t.type === 'expense');
  const totalIncome = income.reduce((acc, t) => acc + parseFloat(t.amount), 0);
  const totalExpense = expenses.reduce((acc, t) => acc + parseFloat(t.amount), 0);
  const total = totalIncome - totalExpense;

  return (
    <div className="container py-4 bg-white min-vh-100 d-flex flex-column justify-content-between">
      <div>
        <button onClick={() => navigate('/')} className="btn btn-link text-dark mb-3">←</button>
        <h2 className="fw-bold mb-3">Home</h2>

        <div className="card mb-4">
          <div className="card-body">
            <p className="text-muted mb-1">Total balance</p>
            <h3 className="fw-bold text-primary">${total.toFixed(2)}</h3>
            <div className="d-flex justify-content-between mt-2">
              <span>Income: ${totalIncome.toFixed(2)}</span>
              <span>Expenses: ${totalExpense.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <h4 className="fw-bold">Categories</h4>
        <ul className="list-group mb-5">
          {income.concat(expenses).slice(0, 2).map((t, i) => (
            <li key={i} className="list-group-item d-flex align-items-center">
              <span className="me-2">📊</span>
              {t.category}: ${parseFloat(t.amount).toFixed(2)}
            </li>
          ))}
        </ul>
      </div>

      {/* ✅ Bottom Nav - aligned with container */}
      <div className="d-flex justify-content-around py-3 border-top">
        <button onClick={() => navigate('/home')} className="btn btn-light">🏠</button>
        <button onClick={() => navigate('/add-income')} className="btn btn-light">➕</button>
        <button onClick={() => navigate('/transactions')} className="btn btn-light">⚙️</button>
      </div>
    </div>
  );
}
// This code defines a Home component that fetches transactions from an API, calculates total income, expenses, and balance, and displays them along with a list of categories. It also includes navigation buttons for home, adding income, and viewing transactions.