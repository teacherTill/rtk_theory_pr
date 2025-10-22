import React from 'react'
import { Value } from '../Value/Value'
import { Increment } from '../Increment/Increment'
import { Decrement } from '../Decrement/Decrement'

export const Counter = () => {
  return (
    <div>
      <Value />
      <Increment />
      <Decrement />
    </div>
  )
}
