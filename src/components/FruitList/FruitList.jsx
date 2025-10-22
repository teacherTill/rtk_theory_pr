import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteFruit } from '../../store/slices/fruitSlice'

export const FruitList = () => {
  const { fruits } = useSelector((state) => state.fruits)
  const dispatch = useDispatch()

  const handleDeleteFruit = (id) => {
    dispatch(deleteFruit(id))
  }

  return (
    <div>
      <div
        style={{
          maxWidth: 600,
          display: 'flex',
          gap: 10,
          flexDirection: 'column',
          padding: 20,
          marginTop: 30,
          border: '1px solid black',
          borderRadius: 5,
        }}
      >
        {fruits.map((fruit) => (
          <div
            style={{
              background: '#0000005c',
              borderRadius: 10,
              color: 'teal',
              padding: 5,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
            key={fruit.id}
          >
            <p>{fruit.name}</p>
            <button onClick={() => handleDeleteFruit(fruit.id)}>
              delete fruit
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
