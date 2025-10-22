import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  fruits: [
    { id: 1, name: 'apple' },
    { id: 2, name: 'orange' },
    { id: 3, name: 'banana' },
    { id: 4, name: 'mango' },
  ],
}

const fruitSlice = createSlice({
  name: 'fruits',
  initialState,
  reducers: {
    deleteFruit: (state, action) => {
      state.fruits = state.fruits.filter((fruit) => fruit.id !== action.payload)
    },
  },
})

export default fruitSlice.reducer
export const { deleteFruit } = fruitSlice.actions
