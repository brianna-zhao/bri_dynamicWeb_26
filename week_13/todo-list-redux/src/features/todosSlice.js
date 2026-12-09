// I would use useState just because i am have more practice with it and app has one page
// so App can pass the todos to the components easily.
// Switch to useReducer if the logic become too complex.
// I would consider Redux if more pages needed to read/update the same todos.
//i'm gonna be honest i'm still in like a 50% understandng of how redux work.
//like i kinda know how it works but idk how to do it from strach still. 
// 5 await calls
//todos still there and console pop a warining, 
// i through all the todos will be gone
//and shows could't reach server is npm run server running
import {createSlice} from '@reduxjs/toolkit'

const todosSlice = createSlice({
  name: 'todos',

  initialState: {
    items: [],
    isLoading: true,
    error: null,
  },

  reducers: {
    // the server answered. Replace the list with what it sent.
    todosLoaded(state, action) {
      state.items = action.payload
      state.isLoading = false
      state.error = null
    },

    loadingFailed(state, action) {
      state.error = action.payload
      state.isLoading = false
    },

    // the payload is the todo the SERVER sent back, with its id already on
    // it. We are not inventing ids on this side.
    todoAdded(state, action) {
      state.items.push(action.payload)
    },

    todoRemoved(state, action) {
      const id = action.payload
      state.items = state.items.filter((todo) => todo.id !== id)
    },

    todoUpdated(state, action) {
      const updated = action.payload
      const todo = state.items.find((item) => item.id === updated.id)

      if (todo) {
        // Immer again. Change the one we found and leave the rest alone.
        todo.title = updated.title
      }
    },

    todoDoneUpdated(state, action) {
      const {id, done} = action.payload
      const todo = state.items.find((item) => item.id === id)

      if (todo) {
        todo.done = done
  }
},
  },
})

export const {
  todosLoaded,
  loadingFailed,
  todoAdded,
  todoRemoved,
  todoUpdated,
  todoDoneUpdated,
} = todosSlice.actions

export const selectTodos = (state) => state.todos.items
export const selectIsLoading = (state) => state.todos.isLoading
export const selectError = (state) => state.todos.error
export const selectRemainTodoCount = (state) =>state.todos.items.filter((todo) => !todo.done).length
export default todosSlice.reducer