import { useCart } from '../components/cartContext'
import Link from 'next/link'
export default function Cart(){
  const { cart, dispatch } = useCart()
  const total = cart.reduce((s,i)=> s + i.price * i.qty, 0)
  return (
    <div>
      <h1 className='text-2xl font-bold mb-4'>Cart</h1>
      {cart.length===0 && <div className='card'>Your cart is empty</div>}
      <div className='space-y-4'>
        {cart.map(item=> (
          <div key={item.id} className='card flex justify-between items-center'>
            <div>
              <div className='font-semibold'>{item.title}</div>
              <div className='text-sm text-gray-500'>{item.qty} x {item.price} ج.م</div>
            </div>
            <div className='flex gap-2'>
              <button className='btn' onClick={()=> dispatch({type:'REMOVE', payload:item.id})}>Remove</button>
            </div>
          </div>
        ))}
      </div>
      <div className='mt-4 font-bold'>Total: {total} ج.م</div>
      <div className='mt-4 flex gap-2'><Link href='/checkout'><a className='btn'>Checkout</a></Link></div>
    </div>
  )
}
