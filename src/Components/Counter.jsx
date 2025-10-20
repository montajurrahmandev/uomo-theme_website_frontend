import React from 'react'
import Container from './Container'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, reset } from '../features/counter/counterSlice'



const Counter = () => {
    const count = useSelector(state => state.counter.value)
    const dispatch = useDispatch()


  return (
    <>
<Container className={"text-center"}>
        <h1>{count}</h1>
    <button onClick={()=> dispatch(increment()) } className='bg-teal-500 px-7 py-3.5 rounded-2xl mr-3'>Increment</button>
    <button onClick={()=> dispatch(decrement())} className='bg-teal-500 px-7 py-3.5 rounded-2xl'>Deccrement</button>
    <button onClick={()=> dispatch(reset())} className='bg-teal-500 px-7 py-3.5 rounded-2xl'>Reset</button>

</Container>
    </>
  )
}

export default Counter