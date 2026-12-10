import {configureStore} from '@reduxjs/toolkit'
import todosReducer from './features/todosSlice'
import expensesReducer from './features/expensesSlice'
import budgetsReducer from './features/budgetsSlice'
import wishlistReducer from './features/wishlistSlice'


// One slice this time. The print shop had three, and the shape of the file
// does not change.
export const store = configureStore({
  reducer: {
    todos: todosReducer,
    expenses: expensesReducer,
    budgets: budgetsReducer,
    wishlist: wishlistReducer,

  },
})
