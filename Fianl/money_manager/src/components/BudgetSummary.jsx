import {useSelector,useDispatch} from 'react-redux'
import {useState} from 'react'

import {selectSpentByCategory} from '../features/expensesSlice'
import { createBudget, updateBudget } from '../api'
import { budgetAdded, budgetUpdated } from '../features/budgetsSlice'
import BudgetEdit from './BudgetEdit'

const BudgetSummary = () => {
  const month = '2026-12'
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

   return (
  <div className="mt-6 rounded border border-gray-200 p-4">
    <h2 className="text-xl font-bold">Monthly Budget · {month}</h2>

    <label className="my-3 block">
      Category
      <select
        value={category}
        disabled={isSaving}
        onChange={(event) => {
          setCategory(event.target.value)
          handleCancel()
        }}
        className="ml-2 rounded border border-gray-300 px-2 py-1"
      >
        <option value="Shopping">Shopping</option>
        <option value="Food">Food</option>
        <option value="Transportation">Transportation</option>
        <option value="Entertainment">Entertainment</option>
      </select>
    </label>

    {budget && <p>Budget: ${budget.limit.toFixed(2)}</p>}
    <p>Spent: ${spent.toFixed(2)}</p>

    {budget ? (
        <p>Remaining: ${(budget.limit - spent).toFixed(2)}</p>
        ) : (
        <p className="text-gray-500">No budget set for {category}.</p>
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
            className="mt-3 text-blue-700"
        >
            {budget ? 'Edit Budget' : 'Set Budget'}
        </button>
        )}
  </div>
)}

export default BudgetSummary