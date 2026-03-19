import React from 'react'
import { Pressable, View, Text } from 'react-native'
import { useSelector,useDispatch } from 'react-redux'
import { decrement, increment, incrementByAmount } from '../redux/counterSlice'

const MiComponente = () => {
    const numero = useSelector((state) => state.counter.value)
    const dispatch = useDispatch();

    const incrementar = () => {
        dispatch(increment())
    }

    const decrementar = () => {
        dispatch(decrement())
    }

    const incrementarPorMonto = () => {
        dispatch(incrementByAmount(10))
    }
  return (
    <View>
      <Text>value = {numero}</Text>
      <Pressable style={{borderColor: '#333', borderWidth: 1, borderRadius:10, padding: 5}} onPress={incrementar}>
          <Text>Incrementar</Text>
      </Pressable>

      <Pressable style={{borderColor: '#333', borderWidth: 1, borderRadius:10, padding: 5}} onPress={decrementar}>
          <Text>Decrementar</Text>
      </Pressable>

      <Pressable style={{borderColor: '#333', borderWidth: 1, borderRadius:10, padding: 5}} onPress={incrementarPorMonto}>
          <Text>Incrementar por monto</Text>
      </Pressable>
    </View>
  )
}

export default MiComponente