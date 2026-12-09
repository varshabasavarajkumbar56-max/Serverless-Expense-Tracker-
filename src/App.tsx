import { useState } from 'react'
import './App.css'

type Expense = {
  id: number
  title: string
  category: string
  amount: number
  date: string
}

function App() {
  const [expenses, setExpenses] = useState<Expense[]>([
    { id: 1, title: 'Food', category: 'Food', amount: 500, date: '2026-11-19' },
    { id: 2, title: 'Travel', category: 'Travel', amount: 300, date: '2026-11-19' },
    { id: 3, title: 'Shopping', category: 'Shopping', amount: 1200, date: '2026-11-19' }
  ])

  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)

  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Food')
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState('2026-11-19')

  const [searchTerm, setSearchTerm] = useState('')
const [selectedCategory, setSelectedCategory] = useState('All')
const [sortBy, setSortBy] = useState('newest')

  const totalExpenses = expenses.reduce(
    (total, expense) => total + expense.amount, 0
  )

  const filteredExpenses = expenses
  .filter((expense) =>
    expense.title.toLowerCase().includes(searchTerm.toLowerCase())
  )
  .filter((expense) =>
    selectedCategory === 'All' ||
    expense.category === selectedCategory
  )
  .sort((a, b) => {
    if (sortBy === 'newest') {
      return b.date.localeCompare(a.date)
    }
    if (sortBy === 'oldest') {
      return a.date.localeCompare(b.date)
    }
    if (sortBy === 'amount-high') {
      return b.amount - a.amount
    }
    return a.amount - b.amount
  })

  const resetForm = () => {
    setTitle('')
    setAmount('')
    setCategory('Food')
    setDate('2026-11-19')
    setEditingId(null)
    setShowForm(false)
  }

  const addExpense = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!title.trim() || !amount || Number(amount) <= 0 || !date) {
      return
    }

    if (editingId !== null) {
      setExpenses(expenses.map((expense) =>
        expense.id === editingId
          ? {
              ...expense,
              title: title.trim(),
              category,
              amount: Number(amount),
              date
            }
          : expense
      ))
    } else {
      const newExpense: Expense = {
        id: Date.now(),
        title: title.trim(),
        category,
        amount: Number(amount),
        date
      }

      setExpenses([newExpense, ...expenses])
    }

    resetForm()
  }

  const editExpense = (expense: Expense) => {
    setTitle(expense.title)
    setCategory(expense.category)
    setAmount(String(expense.amount))
    setDate(expense.date)
    setEditingId(expense.id)
    setShowForm(true)
  }

  const deleteExpense = (id: number) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this expense?'
    )

    if (confirmDelete) {
      setExpenses(expenses.filter((expense) => expense.id !== id))
    }
  }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>Expense<span>Flow</span></h2>
        <p className="menu-title">MENU</p>
        <nav>
          <p className="active">▦ Dashboard</p>
          <p>↗ Transactions</p>
          <p>▤ Categories</p>
          <p>◷ Reports</p>
        </nav>
        <div className="sidebar-bottom">
          <p>☁ AWS Cloud Powered</p>
          <p>Serverless Expense Tracker</p>
        </div>
      </aside>

      <main className="main">
        <header>
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Here's your expense overview.</p>
          </div>
          <div className="profile">VK</div>
        </header>

        <button
          className="add-expense-btn"
          onClick={() => {
            resetForm()
            setShowForm(true)
          }}
        >
          + Add Expense
        </button>

        {showForm && (
          <div className="expense-modal">
            <form className="expense-form" onSubmit={addExpense}>
              <h2>{editingId !== null ? 'Edit Expense' : 'Add New Expense'}</h2>

              <label>Expense Title</label>
              <input
                type="text"
                placeholder="Enter expense name"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />

              <label>Amount (₹)</label>
              <input
                type="number"
                placeholder="Enter amount"
                min="0.01"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />

              <label>Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option>Food</option>
                <option>Travel</option>
                <option>Shopping</option>
                <option>Entertainment</option>
                <option>Other</option>
              </select>

              <label>Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />

              <button type="submit">
                {editingId !== null ? 'Update Expense' : 'Save Expense'}
              </button>

              <button
                type="button"
                className="cancel-btn"
                onClick={resetForm}
              >
                Cancel
              </button>
            </form>
          </div>
        )}

        <section className="cards">
          <div className="card">
            <p>Total Balance</p>
            <h2>₹{(37500 - totalExpenses).toLocaleString('en-IN')}</h2>
            <small>Available balance</small>
          </div>

          <div className="card">
            <p>Total Expenses</p>
            <h2>₹{totalExpenses.toLocaleString('en-IN')}</h2>
            <small>This month</small>
          </div>

          <div className="card">
            <p>Total Income</p>
            <h2>₹37,500</h2>
            <small>This month</small>
          </div>
        </section>

        <section className="content">
          <div className="panel">
            <h3>Recent Transactions</h3>
            <p className="muted">Your latest expenses will appear here.</p>

            <div className="transaction-controls">
  <input
    type="text"
    placeholder="Search expenses..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />

  <select
    value={selectedCategory}
    onChange={(e) => setSelectedCategory(e.target.value)}
  >
    <option value="All">All Categories</option>
    <option value="Food">Food</option>
    <option value="Travel">Travel</option>
    <option value="Shopping">Shopping</option>
    <option value="Entertainment">Entertainment</option>
    <option value="Other">Other</option>
  </select>

  <select
    value={sortBy}
    onChange={(e) => setSortBy(e.target.value)}
  >
    <option value="newest">Newest First</option>
    <option value="oldest">Oldest First</option>
    <option value="amount-high">Highest Amount</option>
    <option value="amount-low">Lowest Amount</option>
  </select>
</div>

            {filteredExpenses.map((expense) => (
              <div className="transaction" key={expense.id}>
                <span>
                  {expense.category} - {expense.title}
                </span>

                <div className="transaction-actions">
                  <b>− ₹{expense.amount.toLocaleString('en-IN')}</b>

                  <button
                    type="button"
                    className="edit-btn"
                    onClick={() => editExpense(expense)}
                  >
                    ✏️ Edit
                  </button>

                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() => deleteExpense(expense.id)}
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
            {filteredExpenses.length === 0 && (
  <p className="muted">No transactions found.</p>
)}
          </div>

          <div className="panel">
            <h3>Expense Summary</h3>
            <p className="muted">Monthly spending overview</p>

            {['Food', 'Travel', 'Shopping', 'Entertainment', 'Other'].map(
              (item) => {
                const total = expenses
                  .filter((expense) => expense.category === item)
                  .reduce((sum, expense) => sum + expense.amount, 0)

                return (
                  <div className="summary" key={item}>
                    <span>{item}</span>
                    <b>₹{total.toLocaleString('en-IN')}</b>
                  </div>
                )
              }
            )}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App