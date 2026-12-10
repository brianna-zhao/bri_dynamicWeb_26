import { createSlice } from '@reduxjs/toolkit'

const wishlistSlice = createSlice({
  name: 'wishlist',

  initialState: {
    items: [],
    isLoading: true,
    error: null,
  },

  reducers: {
    wishlistLoaded(state, action) {
      state.items = action.payload
      state.isLoading = false
      state.error = null
    },

    wishlistLoadFailed(state, action) {
      state.error = action.payload
      state.isLoading = false
    },

    wishlistItemAdded(state, action) {
      state.items.push(action.payload)
    },

    wishlistItemRemoved(state, action) {
      const id = action.payload
      state.items = state.items.filter((item) => item.id !== id)
    },

    wishlistItemUpdated(state, action) {
      const updated = action.payload
      const item = state.items.find((item) => item.id === updated.id)

      if (item) {
        item.name = updated.name
        item.price = updated.price
        item.category = updated.category
      }
    },
  },
})

export const {
  wishlistLoaded,
  wishlistLoadFailed,
  wishlistItemAdded,
  wishlistItemRemoved,
  wishlistItemUpdated,
} = wishlistSlice.actions

export const selectWishlistItems = (state) => state.wishlist.items
export const selectWishlistIsLoading = (state) => state.wishlist.isLoading
export const selectWishlistError = (state) => state.wishlist.error

export default wishlistSlice.reducer