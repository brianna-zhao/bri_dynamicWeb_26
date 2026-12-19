import {useEffect, useState} from 'react'
import {useSelector, useDispatch} from 'react-redux'
import TodoCreate from './components/TodoCreate'
import TodoList from './components/TodoList'

import ExpenseCreate from './components/ExpenseCreate'
import ExpenseList from './components/ExpenseList'
import WishlistList from './components/WishlistList'
import WishlistCreate from './components/WishlistCreate'
import BudgetSummary from './components/BudgetSummary'

import {fetchTodos, fetchExpenses, fetchBudgets,fetchWishlist} from './api'
import {
  todosLoaded,
  loadingFailed,
  selectTodos,
  selectIsLoading,
  selectError,
  selectTodoCount,
} from './features/todosSlice'
import {expensesLoaded, selectExpenses} from './features/expensesSlice'
import {budgetsLoaded, budgetsLoadFailed} from './features/budgetsSlice'
import {wishlistLoaded, wishlistLoadFailed,} from './features/wishlistSlice'


const App = () => {
  const dispatch = useDispatch()
  const todos = useSelector(selectTodos)
  const expenses = useSelector(selectExpenses)

  const isLoading = useSelector(selectIsLoading)
  const error = useSelector(selectError)
  const count = useSelector(selectTodoCount)

  const [month, setMonth] = useState(() => {
    const today = new Date()
    const year = today.getFullYear()
    const monthNumber = String(today.getMonth() + 1).padStart(2, '0')
    return `${year}-${monthNumber}`
  })

  // Look at what this effect has to do. It talks to the server, it decides
  // which action to dispatch, and it handles the failure. None of that is
  // rendering, and none of it belongs in a component.
  useEffect(() => {
    const load = async () => {
      try {
        const todos = await fetchTodos()
        dispatch(todosLoaded(todos))
      } catch (err) {
        console.error(err)
        dispatch(loadingFailed('Could not reach the server. Is `npm run server` running?'))
      }
    }

    load()
  }, [dispatch])

  useEffect(() => {
    const loadExpenses = async () => {
      try {
        const data = await fetchExpenses()
        dispatch(expensesLoaded(data))
      } catch (error) {
        console.error('Could not load expenses:', error)
      }
    }

    loadExpenses()
  }, [dispatch])

  useEffect(() => {
    const loadBudgets = async () => {
      try {
        const data = await fetchBudgets()
        dispatch(budgetsLoaded(data))
      } catch {
        dispatch(budgetsLoadFailed('Could not load budgets.'))
      }
    }

    loadBudgets()
    } , [dispatch])

    useEffect(() => {
      const loadWishlist = async () => {
        try {
          const items = await fetchWishlist()
          dispatch(wishlistLoaded(items))
        } catch {
          dispatch(wishlistLoadFailed('Could not load your wishlist.'))
        }
      }

      loadWishlist()
    }, [dispatch])
{/* <h1 className="text-3xl font-bold mb-6">Todo List</h1>
      <TodoCreate />

      {isLoading && <p className="text-gray-500">Loading your todos...</p>}

      {error && <p className="rounded bg-red-50 p-3 text-red-700">{error}</p>}

      {!isLoading && !error && todos.length === 0 ? (
        <p className="text-gray-500">Nothing yet. Add something above.</p>
      ) : (
        <TodoList />
      )} */}

      {/* 
      <div>
        <h2>Expenses</h2>
        <ul>
          {expenses.map((expense) => (
            <li key={expense.id}>
              {expense.name} — ${expense.amount.toFixed(2)}
            </li>
          ))}
        </ul>
</div> */}
  return (
  <div className="money-page">
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <h1 className="money-title mb-5 text-3xl font-bold tracking-tight sm:text-4xl">
        Money Manager
      </h1>

      <BudgetSummary month={month} onMonthChange={setMonth} />

      <div className="mt-6 grid grid-cols-1 items-start gap-6 md:grid-cols-2">
        <div className=	"money-panel money-panel--expenses p-4 sm:p-5">
          <h2 className="text-xl font-bold">Expenses</h2>
          <ExpenseCreate />
          <ExpenseList />
        </div>

        <div className="money-panel money-panel--wishlist p-4 sm:p-5">
          <h2 className="text-xl font-bold">Wishlist</h2>
          <WishlistCreate />
          <WishlistList month={month} />
        </div>
      </div>
    </main>
  </div>
)}

export default App
