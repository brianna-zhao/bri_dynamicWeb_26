//state.favourites.ids started to be an empty list, and everytime i fav an slice the list grow with the id of that slice->['p1','p2']

import { createSlice } from '@reduxjs/toolkit'

const favSlice = createSlice({
  name: 'favourites',
  initialState: {
    ids: [],
  },
  reducers: {
    favouriteToggled(state, action) {
      const id = action.payload

      if (state.ids.includes(id)) {
        state.ids = state.ids.filter((savedId) => savedId !== id)
      } else {
        state.ids.push(id)
      }
    },
  },
})

export const { favouriteToggled } = favSlice.actions

export const selectFavouriteIds = (state) => state.favourites.ids

export const selectFavouriteCount = (state) =>
  selectFavouriteIds(state).length

export default favSlice.reducer