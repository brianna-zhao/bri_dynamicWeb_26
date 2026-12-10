import {useState } from 'react'
import {useDispatch } from 'react-redux'
import ExpenseEdit from './ExpenseEdit'
import {deleteExpense, updateExpense } from '../api'
import {expenseRemoved, expenseUpdated } from '../features/expensesSlice'

const ExpenseItem = (props) => {
  const {expense } = props
  const dispatch = useDispatch()

  const [showEdit, setShowEdit] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleDelete = async () => {
    setError('')
    setIsSubmitting(true)

    try {
      await deleteExpense(expense.id)
      dispatch(expenseRemoved(expense.id))
    } catch {
      setError('Could not delete this expense. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleEditClick = () => {
    setError('')
    setShowEdit(true)
  }

  const handleCancel = () => {
    setError('')
    setShowEdit(false)
  }

  const handleSubmit = async (id, changes) => {
    if (!changes.name) {
      setError('Enter a name for this expense.')
      return
    }

    setError('')
    setIsSubmitting(true)

    try {
      const updated = await updateExpense(id, changes)
      dispatch(expenseUpdated(updated))
      setShowEdit(false)
    } catch {
      setError('Could not save your changes. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (showEdit) {
    return (
      <li className="border-b border-gray-200 py-3">
        <ExpenseEdit
          expense={expense}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isSaving={isSubmitting}
          error={error}
        />
      </li>
    )
  }

  return (
    <li className="border-b border-gray-200 py-3">
    <div className="flex items-center justify-between gap-3">
        <div>
            <p className="font-medium">
                {expense.name} — ${expense.amount.toFixed(2)}
            </p>
            <p className="text-sm text-gray-500">
                {expense.category} · {expense.date}
            </p>
        </div>
        <div className="flex gap-3 text-sm">
          <button
            type="button"
            onClick={handleEditClick}
            disabled={isSubmitting}
            className="text-blue-700"
          >
            Edit
          </button>
          <button
            type="button"
            onClick={handleDelete}
            disabled={isSubmitting}
            className="text-red-600"
          >
            Delete
          </button>
        </div>
      </div>

      {error && <p role="alert" className="text-red-600">{error}</p>}
    </li>
  )
}

export default ExpenseItem