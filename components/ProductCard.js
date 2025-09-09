import Link from 'next/link'
import { useCart } from './cartContext'
import { useState } from 'react'
export default function ProductCard({p, lang}){
  const { dispatch } = useCart()
  const [show, setShow] = useState(false)
  const add = ()=>{
    dispatch({type:'ADD', payload:{id:p.id, title:p.title_en, price:p.price, qty:1}})
    setShow(true)
    setTimeout(()=>setShow(false),1500)
  }
  return (
    <div className='card'>
      <div className='h-44 bg-gray-100 dark:bg-gray-700 mb-3 flex items-center justify-center'>
        <img src='/placeholder.svg' alt='' className='h-full object-contain' />
      </div>
      <h3 className='font-semibold'>{lang==='ar'?p.title_ar:p.title_en}</h3>
      <p className='text-sm text-gray-500'>{lang==='ar'?p.desc_ar:p.desc_en}</p>
      <div className='mt-3 flex justify-between items-center'>
        <span className='font-bold'>{p.price} ج.م</span>
        <div className='flex gap-2 items-center'>
          <button className='btn' onClick={add}>{lang==='ar'?'إضافة':'Add'}</button>
          <Link href={'/product/'+p.slug}><a className='text-sm underline'>{lang==='ar'?'عرض':'View'}</a></Link>
        </div>
      </div>
      {show && <div className='mt-2 text-sm text-green-500'>Added</div>}
    </div>
  )
}
