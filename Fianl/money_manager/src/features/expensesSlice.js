import { createSlice } from '@reduxjs/toolkit'

const expensesSlice = createSlice({
  name: 'expenses',
  initialState: {
    items: [],
  },
  reducers: {
    expensesLoaded(state, action) {
        state.items = action.payload
    },
    expenseAdded(state, action) {
        state.items.push(action.payload)
    },
    expenseUpdated(state, action) {
        const updatedExpense = action.payload
        const index = state.items.findIndex(
            (expense) => expense.id === updatedExpense.id
        )

        if (index !== -1) {
            state.items[index] = updatedExpense
        }},

    expenseRemoved(state, action) {
        state.items = state.items.filter(
            (expense) => expense.id !== action.payload
        )
        },

    },
})

export const {
  expensesLoaded,
  expenseAdded,
  expenseUpdated,
  expenseRemoved,
} = expensesSlice.actions
export const selectExpenses = (state) => state.expenses.items

export default expensesSlice.reducer

export const selectSpentByCategory = (state, month, category) => {
  const matchingExpenses = selectExpenses(state).filter((expense) => {
    return expense.date.startsWith(month) && expense.category === category
  })

  return matchingExpenses.reduce((total, expense) => {
    return total + expense.amount
  }, 0)
}