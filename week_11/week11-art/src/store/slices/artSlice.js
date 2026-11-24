import {createSelector, createSlice, nanoid} from '@reduxjs/toolkit'

const artSlice = createSlice({
  name: 'art',

  initialState: {
    searchTerm: '',
    data: [], // an array of {id, name, price}
  },

  reducers: {
    changeSearchTerm(state, action) {
      state.searchTerm = action.payload
    },

    addArt(state, action) {
      // A SLICE CANNOT SEE ANOTHER SLICE'S STATE. The name and the price
      // live in formSlice, and there is no way to reach them from here.
      // So the component reads them and sends them in the payload.
      // Assume action.payload is {name: 'Mondrian, Composition II', price: 500}
      state.data.push({
        id: nanoid(),
        name: action.payload.name,
        price: action.payload.price,
      })
    },

    removeArt(state, action) {
      // assume action.payload is the id of the piece to remove
      state.data = state.data.filter((item) => item.id !== action.payload)
    },

    clearCollection(state) {
      state.data = []
    },
  },
})

export const {changeSearchTerm, addArt, removeArt , clearCollection,} = artSlice.actions

// export const selectVisibleArt = (state) =>
//     state.art.data.filter((art)=>
//         art.name.toLowerCase().includes(state.art.searchTerm.toLowerCase())
// )

// export const selectVisibleArt = createSelector(
//   [(state)=> state.art.date,(state) => state.art.searchTerm],
//     (date, searchTerm)=>
//         date.filter((art)=>
//     art.name.toLowerCase().includes(state.art.searchTerm.toLowerCase()))

// )

export const selectVisibleArt = createSelector(
  [(state) => state.art.data, (state) => state.art.searchTerm],
  (data, searchTerm) =>
    data.filter((art) =>
      art.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
)


// export const selectTotalValue = (state) =>
//     selectVisibleArt(state).reduce((running, art) => running+art.price,0)

export const selectTotalValue = createSelector([selectVisibleArt], 
    (visible) =>visible.reduce((running, art)=>running +art.price, 0))

export const selectVisibleCount = createSelector(
  [selectVisibleArt],
  (visible) => visible.length
)


export const artReducer = artSlice.reducer

