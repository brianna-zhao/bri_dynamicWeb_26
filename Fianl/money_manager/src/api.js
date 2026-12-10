import axios from 'axios'

// everything in this file knows one thing: how to talk to our server.
// No React in here at all.
const BASE = 'http://localhost:3001'

export const fetchTodos = async () => {
  const response = await axios.get(`${BASE}/todos`)
  return response.data
}

export const fetchExpenses = async () => {
  const response = await axios.get(`${BASE}/expenses`)
  return response.data
}

export const fetchBudgets = async () => {
  const response = await axios.get(`${BASE}/budgets`)
  return response.data
}

export const fetchWishlist = async () => {
  const response = await axios.get(`${BASE}/wishlist`)
  return response.data
}


export const createTodo = async (title) => {
  // we send the title. The server sends back the whole todo, WITH an id.
  const response = await axios.post(`${BASE}/todos`, {title})
  return response.data
}

export const createExpense = async (expense) => {
  const response = await axios.post(`${BASE}/expenses`, expense)
  return response.data
}

export const createBudget = async (budget) => {
  const response = await axios.post(`${BASE}/budgets`, budget)
  return response.data
}

export const createWishlistItem = async (item) => {
  const response = await axios.post(`${BASE}/wishlist`, item)
  return response.data
}

export const deleteTodo = async (id) => {
  await axios.delete(`${BASE}/todos/${id}`)
}

export const deleteExpense = async (id) => {
  await axios.delete(`${BASE}/expenses/${id}`)
}

export const deleteWishlistItem = async (id) => {
  await axios.delete(`${BASE}/wishlist/${id}`)
}

export const updateTodo = async (todo) => {
  // PUT REPLACES the record. Send the whole todo, not just the bit that
  // changed, or everything else on it is gone.
  const response = await axios.put(`${BASE}/todos/${todo.id}`, todo)
  return response.data
}

export const updateExpense = async (id, changes) => {
  const response = await axios.patch(`${BASE}/expenses/${id}`, changes)
  return response.data
}

export const updateBudget = async (id, changes) => {
  const response = await axios.patch(`${BASE}/budgets/${id}`, changes)
  return response.data
}

export const updateWishlistItem = async (item) => {
  const response = await axios.put(`${BASE}/wishlist/${item.id}`, item)
  return response.data
}
