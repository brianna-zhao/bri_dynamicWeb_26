import { useState } from 'react'

const ExpenseEdit = (props) => {
  const { expense, onSubmit, onCancel, isSaving, error } = props

  const [name, setName] = useState(expense.name)
  const [amount, setAmount] = useState(String(expense.amount))
  const [category, setCategory] = useState(expense.category)
  const [date, setDate] = useState(expense.date)

  const handleSubmit = (event) => {
    event.preventDefault()

    onSubmit(expense.id, {
      name: name.trim(),
      amount: Number(amount),
      category,
      date,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="money-edit mt-3">
      <label>
        Name
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
          className="money-field"
        />
      </label>

      <label>
        Amount ($)
        <input
          type="number"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          min="0.01"
          step="0.01"
          required
          className="money-field"
        />
      </label>

      <label>
        Category
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          required
          className="money-field"
        >
          <option value="Food">Food</option>
          <option value="Shopping">Shopping</option>
          <option value="Transportation">Transportation</option>
          <option value="Entertainment">Entertainment</option>
        </select>
      </label>

      <label>
        Date
        <input
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          required
          className="money-field"
        />
      </label>

      {error && <p role="alert" className="text-red-600">{error}</p>}

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={isSaving}
          className="money-button"
        >
          {isSaving ? 'Saving…' : 'Save'}
        </button>
        <button type="button" onClick={onCancel} disabled={isSaving} className="money-button money-button--secondary">
          Cancel
        </button>
      </div>
    </form>
  )
}

export default ExpenseEdit