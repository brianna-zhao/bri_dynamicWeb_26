import {useSelector,useDispatch} from 'react-redux'
import {useState} from 'react'

import {selectSpentByCategory} from '../features/expensesSlice'

import {selectCategories} from '../features/categorySelectors'

import {createBudget, updateBudget } from '../api'
import { budgetAdded, budgetUpdated } from '../features/budgetsSlice'
import CategoryOptions from './CategoryOptions'
import BudgetEdit from './BudgetEdit'

const BudgetSummary = ({ month, onMonthChange }) => {
  //const category = 'Shopping'
  const [category, setCategory] = useState('Shopping')

  const { items: budgets, isLoading, error } = useSelector(
  (state) => state.budgets
)

const budget = budgets.find((item) => {
  return item.month === month && item.category === category
})

const spent = useSelector((state) =>
    selectSpentByCategory(state, month, category)
  )


const dispatch = useDispatch()
const [showEdit, setShowEdit] = useState(false)
const [isSaving, setIsSaving] = useState(false)
const [saveError, setSaveError] = useState('')

const categories = useSelector(selectCategories)
const [newCategory, setNewCategory] = useState('')


if (isLoading) return <p>Loading budgets…</p>
if (error) return <p role="alert">{error}</p>


const handleSubmit = async (id, changes) => {
    setSaveError('')
    setIsSaving(true)

    try {
    if (id === undefined) {
    const savedBudget = await createBudget({
        month,
        category,
        limit: changes.limit,
    })
    dispatch(budgetAdded(savedBudget))
    } else {
    const updatedBudget = await updateBudget(id, changes)
    dispatch(budgetUpdated(updatedBudget))
    }

    setShowEdit(false)
    } catch {
        setSaveError('Could not save the budget. Please try again.')
    } finally {
        setIsSaving(false)
    }
    }

const handleCancel = () => {
  setSaveError('')
  setShowEdit(false)
}

const remaining = budget ? budget.limit - spent : null

const handleAddCategory = (event) => {
  event.preventDefault()

  const name = newCategory.trim()
  if (!name || isSaving) return

  const existingCategory = categories.find(
    (option) => option.toLowerCase() === name.toLowerCase()
  )

  setCategory(existingCategory ?? name)
  setNewCategory('')
  setSaveError('')
  setShowEdit(true)
}


   return (
    <div className="rounded-2xl bg-[var(--ice)] p-5 sm:p-6">
      <h2 className="text-xl font-bold">Monthly Budget · {month}</h2>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Month
          <input
            type="month"
            value={month}
            disabled={isSaving}
            onChange={(event) => {
              const nextMonth = event.target.value
              if (!nextMonth) return

              onMonthChange(nextMonth)
              handleCancel()
            }}
            className="mt-1 block w-full rounded-lg border border-[var(--slate)] bg-white px-3 py-2"
          />
        </label>

        <label className="block text-sm font-medium">
          Category
          <select
            value={category}
            disabled={isSaving}
            onChange={(event) => {
              setCategory(event.target.value)
              handleCancel()
            }}
            className="mt-1 block w-full rounded-lg border border-[var(--slate)] bg-white px-3 py-2"
          >
            <CategoryOptions current={category} />
            
          </select>
        </label>
      </div>

      <form onSubmit={handleAddCategory} className="mt-3 flex flex-wrap items-end gap-2">
        <label className="min-w-0 flex-1 text-sm font-medium">
            Custom category
            <input
            type="text"
            value={newCategory}
            onChange={(event) => setNewCategory(event.target.value)}
            placeholder="e.g. Travel"
            className="money-field"
            disabled={isSaving}
            required
            />
        </label>

        <button
            type="submit"
            className="money-button"
            disabled={isSaving || !newCategory.trim()}
        >
            Use category
        </button>
        </form>



      <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="budget-stat">
          <dt className="text-sm font-medium">Budget</dt>
          <dd className="mt-1 text-2xl font-bold tabular-nums">
            {budget ? `$${budget.limit.toFixed(2)}` : '—'}
          </dd>
        </div>

        <div className="budget-stat">
          <dt className="text-sm font-medium">Spent</dt>
          <dd className="mt-1 text-2xl font-bold tabular-nums">
            ${spent.toFixed(2)}
          </dd>
        </div>

        <div className="budget-stat budget-stat--remaining">
          <dt className="text-sm font-medium">Remaining</dt>
          <dd className="mt-1 text-2xl font-bold tabular-nums">
            {remaining !== null ? `$${remaining.toFixed(2)}` : '—'}
          </dd>
        </div>
      </dl>

      {!budget && (
        <p className="mt-3 text-sm">No budget set for {category}.</p>
      )}

      {showEdit ? (
        <BudgetEdit
          budget={budget}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isSaving={isSaving}
          error={saveError}
        />
      ) : (
        <button
          type="button"
          onClick={() => setShowEdit(true)}
          className="mt-4 rounded-lg bg-[var(--navy)] px-4 py-2 font-medium text-white hover:bg-[var(--deep-blue)]"
        >
          {budget ? 'Edit Budget' : 'Set Budget'}
        </button>
      )}
    </div>
  )
}

export default BudgetSummary