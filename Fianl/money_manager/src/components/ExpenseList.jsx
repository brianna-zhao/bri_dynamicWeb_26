import { useSelector } from 'react-redux'
import ExpenseItem from './ExpenseItem'
import { selectExpenses } from '../features/expensesSlice'

const ExpenseList = () => {
// Still no props. useSelector replaces useTodosContext and the component
// is otherwise untouched.
  const expenses = useSelector(selectExpenses)

  const renderedExpenses = expenses.map((expense) => {
    return <ExpenseItem key={expense.id} expense={expense} />
  })

  return <ul>{renderedExpenses}</ul>
}

export default ExpenseList