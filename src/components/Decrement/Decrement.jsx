import React from 'react'
import { useDispatch } from 'react-redux'
import { decrement } from '../../store/slices/counterSlice'

export const Decrement = () => {
  console.log(decrement)
  const dispatch = useDispatch()

  const handleDecrement = () => dispatch(decrement())
  return <button onClick={handleDecrement}>Decrement</button>
}
