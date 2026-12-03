import React from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'
import Navbar from '../Navbar'

function Addexpense() {
    const [values, setValues] = React.useState({
        expenseName: '',
        expenseAmount: '',
        expenseDate: '',
        expenseCategory: ''
    })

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
    ]

    const navigate = useNavigate()

    function handleSubmit(e) {
        e.preventDefault()

        axios.post(`${process.env.REACT_APP_EXPENSE_SERVICE_URL}/api/expenses`, values)
        .then(res => {
            navigate('/dashboard')
            console.log(res)
        })
        .catch((err) => console.log(err))
    }

  return (
    <>
    <Navbar />
    <div className="container min-vh-100 d-flex justify-content-center align-items-start pt-5">
        <div className="w-100" style={{ maxWidth: '480px' }}>
            <h3 className="text-center mb-4">Add Expense</h3>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input 
                        type="text" 
                        className="form-control" 
                        id="name" 
                        placeholder="Enter name" 
                        required
                        onChange={(e) => setValues({...values, expenseName: e.target.value})} />
                </div>
                <div className="form-group">
                    <label htmlFor="amount">Amount</label>
                    <input 
                        type="decimal" 
                        className="form-control" 
                        id="amount" 
                        placeholder="Enter amount" 
                        required 
                        onChange={(e) => setValues({...values, expenseAmount: e.target.value})} />
                </div>
                <div className="form-group">
                    <label htmlFor="date">Date</label>
                    <input 
                        type="date" 
                        className="form-control" 
                        id="date" 
                        required 
                        onChange={(e) => setValues({...values, expenseDate: e.target.value})} />
                </div>
                <div className="form-group">
                    <label htmlFor="category">Category</label>
                    <select
                        className="form-control"
                        id="category"
                        name="category"
                        required
                        value={values.expenseCategory}
                        onChange={(e) => setValues({...values, expenseCategory: e.target.value})}
                    >
                        <option value="" disabled>Select a category</option>
                        {categories.map((category) => (
                            <option key={category} value={category}>{category}</option>
                        ))}
                    </select>
                </div>
                
                <br />
                <div className='form-group my-3 text-center'>
                    <button type='submit' className='btn btn-success'>Save</button>
                </div>
            </form>
        </div>
    </div>
    </>
  )
}

export default Addexpense