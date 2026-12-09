import {useState} from 'react'
import {useDispatch} from 'react-redux'
import TodoEdit from './TodoEdit'
import {deleteTodo, updateTodo, updateTodoDone} from '../api'
import {todoRemoved, todoUpdated, todoDoneUpdated} from '../features/todosSlice'

const TodoItem = (props) => {
  const {todo} = props
  const dispatch = useDispatch()
  // Local state, and still correct. Redux is for things other components
  // need. Nobody else cares whether this row is being edited.
  const [showEdit, setShowEdit] = useState(false)

  const handleDelete = async () => {
    await deleteTodo(todo.id)
    dispatch(todoRemoved(todo.id))
  }

  const handleEditClick = () => {
    setShowEdit(!showEdit)
  }

  const handleSubmit = async (id, newTitle) => {
    const updated = await updateTodo({...todo, title: newTitle})
    dispatch(todoUpdated(updated))
    setShowEdit(false)
  }

  const handleDoneChange = async (event) => {
    const done = event.target.checked
    const updatedTodo = await updateTodoDone(todo.id, done)
    dispatch(todoDoneUpdated(updatedTodo))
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