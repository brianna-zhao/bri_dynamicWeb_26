//state.favourites.ids started to be an empty list, and everytime i fav an slice the list grow with the id of that slice->['p1','p2']
import {createSlice} from '@reduxjs/toolkit'

const uiSlice = createSlice({
  name: 'ui',

  initialState: {
    colourFilter: 'all',
  },

  reducers: {
    filterChanged(state, action) {
      state.colourFilter = action.payload
    },
  },
})

export const {filterChanged} = uiSlice.actions

export const selectColourFilter = (state) => state.ui.colourFilter

export default uiSlice.reducer