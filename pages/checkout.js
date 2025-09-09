import { useCart } from '../components/cartContext'
import { useState } from 'react'
export default function Checkout(){
  const { cart, dispatch } = useCart()
  const [done, setDone] = useState(false)
  const total = cart.reduce((s,i)=> s + i.price * i.qty, 0)
  const pay = ()=>{ setDone(true); dispatch({type:'CLEAR'}); }
  if(done) return <div className='card'>شكراً! تم إنهاء الطلب (محاكاة)</div>
  return (
    <div>
      <h1 className='text-2xl font-bold mb-4'>Checkout</h1>
      <div className='card mb-4'>
        <div className='font-semibold'>Total: {total} ج.م</div>
        <div className='text-sm text-gray-500'>This is a demo checkout (no real payment). Click Pay to simulate order.</div>
        <div className='mt-4'><button className='btn' onClick={pay}>Pay (Simulate)</button></div>
      </div>
    </div>
  )
}
