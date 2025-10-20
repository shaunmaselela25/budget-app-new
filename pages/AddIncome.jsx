import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function AddIncome() {
  const [form, setForm] = useState({ amount: '', date: '', category: 'Salary', type: 'income' });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (!form.amount || !form.date || !form.category) return;
    await axios.post('http://192.168.110.72:8000/api/transactions/', form);
    navigate('/home');
  };

  return (
    <div className="container py-4 bg-white min-vh-100 d-flex flex-column justify-content-between">
      <div>
        <button onClick={() => navigate('/home')} className="btn btn-link text-dark mb-3">←</button>
        <h2 className="fw-bold mb-4">Add Income</h2>

        <div className="mb-3">
          <input
            name="amount"
            type="number"
            placeholder="Amount"
            className="form-control"
            onChange={handleChange}
            value={form.amount}
          />
        </div>

        <div className="mb-3">
          <input
            name="date"
            type="date"
            className="form-control"
            onChange={handleChange}
            value={form.date}
          />
        </div>

        <div className="mb-4">
          <select
            name="category"
            className="form-select"
            onChange={handleChange}
            value={form.category}
          >
            <option value="Salary">Salary</option>
            <option value="Gift">Gift</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <button
          onClick={handleSubmit}
          className="btn btn-primary w-100 py-2"
        >
          Add
        </button>
      </div>

      {/* ✅ Bottom navigation aligned with the container */}
      <div className="d-flex justify-content-around py-3 border-top">
        <button onClick={() => navigate('/home')} className="btn btn-light">🏠</button>
        <button onClick={() => navigate('/add-income')} className="btn btn-light">➕</button>
        <button onClick={() => navigate('/transactions')} className="btn btn-light">⚙️</button>
      </div>
    </div>
  );
}
