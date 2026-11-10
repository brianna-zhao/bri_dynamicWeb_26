import {createSlice} from '@reduxjs/toolkit'

const cartSlice = createSlice({
  // `name` is a label. It prefixes every action type this slice produces,
  // so the one below becomes the string 'cart/itemAdded'.
  name: 'cart',

  // the shape this slice owns, before anything happens
  initialState: {
    items: [],
  },

  // Each function in here is a reducer: current state in, next state out.
  // Exactly the shape you wrote by hand in Week 08.
  reducers: {
    itemAdded(state, action) {
      const print = action.payload
      const existing = state.items.find((item) => item.id === print.id)

      if (existing) {
        existing.quantity = existing.quantity + 1
        return
      }

      state.items.push({...print, quantity: 1})
    },
  },
})

// createSlice writes the action creators for us, one per reducer, with
// matching names. We just have to export them.
export const {itemAdded} = cartSlice.actions

// and the reducer itself, which is what the store wants
export default cartSlice.reducer