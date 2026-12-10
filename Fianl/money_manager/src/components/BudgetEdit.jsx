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
    <form onSubmit={handleSubmit} className="grid gap-2 py-3">
      <label>
        Month budget ($)
        <input
          type="number"
          min="0"
          step="0.01"
          value={limit}
          onChange={handleChange}
          required
          className="mt-1 block w-full rounded border border-gray-300 px-3 py-2"
        />
      </label>

      {error && <p role="alert" className="text-red-600">{error}</p>}

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={isSaving}
          className="rounded bg-blue-900 px-4 py-2 text-sm text-white"
        >
          {isSaving ? 'Saving…' : 'Save'}
        </button>

        <button type="button" onClick={onCancel} disabled={isSaving}>
          Cancel
        </button>
      </div>
    </form>
  )
}

export default BudgetEdit