import {useState} from 'react'

const BudgetEdit = (props) => {
    const {budget, onSubmit, onCancel, isSaving, error} = props
    const [limit, setLimit] = useState(budget ? String(budget.limit) : '')

    const handleChange = (event) => {
        setLimit(event.target.value)
  }

    const handleSubmit = (event) => {
        event.preventDefault()
        onSubmit(budget?.id, { limit: Number(limit) })  }

  return (
    <form onSubmit={handleSubmit} className="money-edit mt-3">
      <label>
        Month budget ($)
        <input
          type="number"
          min="0"
          step="0.01"
          value={limit}
          onChange={handleChange}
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

export default BudgetEdit