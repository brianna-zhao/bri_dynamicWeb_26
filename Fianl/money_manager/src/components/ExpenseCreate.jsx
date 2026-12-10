import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { createExpense } from '../api'
import { expenseAdded } from '../features/expensesSlice'

export default function ExpenseCreate() {
  const dispatch = useDispatch()
  const [name, setName] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('')
  const [date, setDate] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (!name.trim()) {
      setError('Enter a name for this expense.')
      return
    }

    setIsSubmitting(true)

    try {
      const savedExpense = await createExpense({
        name: name.trim(),
        amount: Number(amount),
        category,
        date,
      })

      dispatch(expenseAdded(savedExpense))

      setName('')
      setAmount('')
      setCategory('')
      setDate('')
    } catch {
      setError('Could not save the expense. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="my-4 grid gap-3">
      <label>
        Name
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />
      </label>

      <label>
        Amount ($)
        <input
          type="number"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          required
        />
      </label>

      <label>
        Category
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          required
        >
          <option value="">Choose a category</option>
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
        />
      </label>

      {error && <p role="alert" className="text-red-600">{error}</p>}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Saving…' : 'Add Expense'}
      </button>
    </form>
  )
}