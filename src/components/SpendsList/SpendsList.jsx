import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addSpend, setError } from '../../store/slices/spendsSlice'

export const SpendsList = () => {
  const [name, setName] = useState('')
  const [amount, setAmount] = useState(0)
  const { error, spends } = useSelector((state) => state.spends)

  const dispatch = useDispatch()

  const handleAddSpend = (e) => {
    e.preventDefault()
    if (name.trim().length !== 0 && amount > 0) {
      dispatch(addSpend({ name, amount }))
      dispatch(setError(''))
    } else {
      dispatch(setError('некорректные данные'))
    }
  }
  console.log(spends)

  return (
    <div>
      <h1>Expense List</h1>
      <form onSubmit={handleAddSpend}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Product Name"
          type="text"
        />
        <input
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount"
          type="number"
        />
        <button type="submit">Add Expense</button>
      </form>
      {error && <h3 style={{ color: 'red' }}>{error}</h3>}
    </div>
  )
}
