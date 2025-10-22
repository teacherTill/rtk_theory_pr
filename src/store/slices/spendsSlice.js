import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  spends: [],
  error: '',
}

const spendsSlice = createSlice({
  name: 'spends',
  initialState,
  reducers: {
    addSpend: (state, action) => {
      state.spends.push({
        id: Date.now(),
        name: action.payload.name,
        amount: action.payload.amount,
      })
    },
    deleteSpend: (state, action) => {
      state.spends = state.spends.filter((spend) => spend.id !== action.payload)
    },
    setError: (state, action) => {
      state.error = action.payload
    },
  },
})

export default spendsSlice.reducer
export const { addSpend, deleteSpend, setError } = spendsSlice.actions
