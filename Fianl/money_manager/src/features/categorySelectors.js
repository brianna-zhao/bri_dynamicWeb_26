import {createSelector} from '@reduxjs/toolkit'

const defaultCategories = ['Shopping', 'Food', 'Transportation', 'Entertainment']

export const selectCategories = createSelector(
  [
    (state) => state.budgets.items,
    (state) => state.expenses.items,
    (state) => state.wishlist.items,
  ],
  (budgets, expenses, wishlist) => {
    const savedCategories = [...budgets, ...expenses, ...wishlist]
      .map((item) => item.category)
      .filter(Boolean)

    return [...new Set([...defaultCategories, ...savedCategories])]
  }
)