import React from 'react'
import { useDispatch } from 'react-redux'
import { increment } from '../../store/slices/counterSlice'

export const Increment = () => {
  const dispatch = useDispatch()

  const handleIncrement = () => dispatch(increment())

  return <button onClick={handleIncrement}>Increment</button>
}
