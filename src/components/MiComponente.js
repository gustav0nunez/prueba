import React from 'react'
import { View } from 'react-native'
import { useSelector,useDispatch } from 'react-redux'
import { increment } from '../redux/counterSlice'

const MiComponente = () => {
    const numero = useSelector((state) => state.counter.value)
  return (
    <Text> value = {numero}</Text>
  )
}

export default MiComponente