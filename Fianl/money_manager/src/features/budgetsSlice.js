import {createSlice} from '@reduxjs/toolkit'
import {selectSpentByCategory} from './expensesSlice'

const budgetsSlice = createSlice({
  name: 'budgets',
  initialState: {
    items: [],
    isLoading: true,
    error: null,
  },
  reducers: {
    budgetsLoaded(state, action) {
      state.items = action.payload
      state.isLoading = false
    },
    budgetsLoadFailed(state, action) {
      state.error = action.payload
      state.isLoading = false
    },
    budgetUpdated(state, action) {
        const updatedBudget = action.payload
        state.items = state.items.map((budget) => {
            return budget.id === updatedBudget.id ? updatedBudget : budget
        })},
    budgetAdded(state, action) {
        state.items.push(action.payload)
},
  },
})
export const selectRemainingCentsByCategory = (state, month, category) => {
  const budget = state.budgets.items.find((item) => {
    return item.month === month && item.category === category
  })
  if (!budget) return null
  const spent = selectSpentByCategory(state, month, category)
  return Math.round((budget.limit - spent) * 100)
}

export const {budgetAdded,budgetsLoaded, budgetsLoadFailed,budgetUpdated } = budgetsSlice.actions
export default budgetsSlice.reducer