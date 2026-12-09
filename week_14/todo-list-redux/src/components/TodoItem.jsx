import {useState} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import TodoEdit from './TodoEdit'
import {removeTodo, editTodo, toggleTodo} from '../features/todosSlice'

const TodoItem = (props) => {
  const {todo} = props
  const dispatch = useDispatch()
  const [showEdit, setShowEdit] = useState(false)

  const handleDelete = () => {
    dispatch(removeTodo(todo.id))
  }

  const handleEditClick = () => {
    setShowEdit(!showEdit)
  }

  const handleSubmit = (id, newTitle) => {
    // one argument only. Everything the thunk needs goes in one value.
    dispatch(editTodo({...todo, title: newTitle}))
    setShowEdit(false)
  }

  const isToggle = useSelector(
    (state) => Boolean(state.todos.pendingById[todo.id])
)

const handleDoneChange = (event) => {
  dispatch(toggleTodo({id: todo.id, done: event.target.checked}))
}

  if (showEdit) {
    return <TodoEdit todo={todo} onSubmit={handleSubmit} />
  }

  return (
    <div className="flex items-center justify-between border-b border-gray-200 py-3">
      <label className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={Boolean(todo.done)}
        disabled={isToggle}
        onChange={handleDoneChange}
      />
      <span className={todo.done ? 'text-gray-500 line-through' : ''}>
        {todo.title}
      </span>
</label>
      <div className="flex gap-3 text-sm">
        <button onClick={handleEditClick} className="text-blue-700">
          edit
        </button>
        <button onClick={handleDelete} className="text-red-600">
          delete
        </button>
      </div>
    </div>
  )
}

export default TodoItem