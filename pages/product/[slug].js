import { useRouter } from 'next/router'
import products from '../../data/products.json'
import { useEffect, useState } from 'react'
import { useCart } from '../../components/cartContext'
export default function Product(){
  const router = useRouter(); const { slug } = router.query
  const [p, setP] = useState(null); const [lang,setLang]=useState('ar')
  const { dispatch } = useCart()
  useEffect(()=> setLang(document.documentElement.lang==='ar'?'ar':'en'),[])
  useEffect(()=>{
    if(!slug) return
    const prod = products.find(x=> x.slug===slug)
    setP(prod)
  },[slug])
  if(!p) return <div>Loading...</div>
  return (
    <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
      <div className='h-96 bg-gray-100 dark:bg-gray-700 flex items-center justify-center'><img src='/placeholder.svg' className='h-full object-contain' /></div>
      <div>
        <h1 className='text-2xl font-bold'>{lang==='ar'?p.title_ar:p.title_en}</h1>
        <p className='mt-4 text-gray-500'>{lang==='ar'?p.desc_ar:p.desc_en}</p>
        <div className='mt-4 text-xl font-bold'>{p.price} ج.م</div>
        <div className='mt-4 flex gap-2'>
          <button className='btn' onClick={()=> dispatch({type:'ADD', payload:{id:p.id, title:p.title_en, price:p.price, qty:1}})}>{lang==='ar'?'إضافة للعربة':'Add to cart'}</button>
          <button className='btn' onClick={()=> dispatch({type:'WISHLIST_ADD', payload:{id:p.id, title:p.title_en}})}>{lang==='ar'?'حفظ':'Save'}</button>
        </div>
      </div>
    </div>
  )
}
