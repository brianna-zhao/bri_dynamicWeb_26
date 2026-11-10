import {configureStore} from '@reduxjs/toolkit'
import cartReducer from './features/cartSlice'

// One store for the whole application. `reducer` is a map: each key becomes
// a top-level slice of state, so our cart lives at state.cart.
export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
})