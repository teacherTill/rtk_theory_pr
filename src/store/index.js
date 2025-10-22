import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './slices/counterSlice'
import fruitReducer from './slices/fruitSlice'
import spendsReducer from './slices/spendsSlice'

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    fruits: fruitReducer,
    spends: spendsReducer,
  },
})
