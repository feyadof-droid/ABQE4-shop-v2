import { useCart } from '../components/cartContext'
export default function Wishlist(){
  const { wishlist, dispatch } = useCart()
  return (
    <div>
      <h1 className='text-2xl font-bold mb-4'>Wishlist</h1>
      {wishlist.length===0 && <div className='card'>No items saved</div>}
      <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
        {wishlist.map(i=> <div key={i.id} className='card flex justify-between items-center'><div>{i.title}</div><button className='btn' onClick={()=> dispatch({type:'ADD', payload:{id:i.id, title:i.title, price:100, qty:1}})}>Add to cart</button></div>)}
      </div>
    </div>
  )
}
