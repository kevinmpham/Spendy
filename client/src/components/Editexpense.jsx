import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../Navbar';


function toIsoExpenseDate(value) {
  const [month, day, year] = value.slice(0, 10).split('-');
  return `${year}-${month}-${day}`;
}

function Editexpense() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const categories = [
    'Housing',
    'Groceries',
    'Restaurant',
    'Entertainment',
    'Transportation',
    'Shopping',
    'Health',
    'Financial',
    'Other'
  ];

  useEffect(() => {
    axios.get(`/api/expenses/${id}`)
      .then((res) => {
        if (res.data) {
          setData({
            ...res.data,
            expenseDate: toIsoExpenseDate(res.data.expenseDate),
          });
        }
      })
      .catch((err) => {
        console.error('Error loading expense:', err);
      })
  }, [id]);

  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    axios.put(`/api/expenses/${id}`, data)
      .then(() => {
        navigate('/dashboard');
      })
      .catch((err) => {
        console.error('Error updating expense:', err);
      });
  }

  return (
    <>
      <Navbar />
      <div className="container min-vh-100 d-flex justify-content-center align-items-start pt-5">
        <div className="w-100" style={{ maxWidth: '480px' }}>
          <h2 className="text-center mb-4">Editing Expense</h2>
          {data && (
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  name="name"
                  placeholder="Enter name"
                  required
                  value={data.expenseName}
                  onChange={(e) => setData({ ...data, expenseName: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label htmlFor="amount">Amount</label>
                <input
                  type="number"
                  className="form-control"
                  id="amount"
                  name="amount"
                  placeholder="Enter amount"
                  required
                  value={data.expenseAmount}
                  onChange={(e) => setData({ ...data, expenseAmount: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label htmlFor="date">Date</label>
                <input
                  type="date"
                  className="form-control"
                  id="date"
                  name="date"
                  required
                  value={data.expenseDate}
                  onChange={(e) => setData({ ...data, expenseDate: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label htmlFor="category">Category</label>
                <select
                  className="form-control"
                  id="category"
                  name="category"
                  required
                  value={data.expenseCategory || ''}
                  onChange={(e) => setData({ ...data, expenseCategory: e.target.value })}
                >
                  <option value="" disabled>Select a category</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
              <div className='form-group my-3 text-center'>
                <button type='submit' className='btn btn-success'>Save</button>
              </div>
            </form>
          )}
        </div>
      </div>
    </>
  );
}

export default Editexpense