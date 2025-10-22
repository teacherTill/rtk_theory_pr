import { useSelector } from 'react-redux'

export const Value = () => {
  const value = useSelector((state) => state.counter.value)

  return <div>{value}</div>
}
