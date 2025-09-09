import products from '../data/products.json'
import ProductCard from '../components/ProductCard'
import { useEffect, useState } from 'react'
export default function Home(){
  const [q,setQ] = useState('')
  const [lang,setLang] = useState('ar')
  const [sort,setSort] = useState('')
  const [filtered, setFiltered] = useState(products)
  useEffect(()=> setLang(document.documentElement.lang==='ar'?'ar':'en'),[])
  useEffect(()=>{
    let res = products.filter(p=> (p.title_en+p.title_ar+p.desc_en+p.desc_ar).toLowerCase().includes(q.toLowerCase()))
    if(sort==='price_asc') res = res.sort((a,b)=>a.price-b.price)
    if(sort==='price_desc') res = res.sort((a,b)=>b.price-a.price)
    setFiltered(res)
  },[q,sort])
  return (
    <div>
      <section className='mb-6 grid grid-cols-1 lg:grid-cols-3 gap-6'>
        <div className='lg:col-span-2 card'>
          <h1 className='text-3xl font-bold mb-2'>{lang==='ar'?'ABQE4 - احلى العروض':'ABQE4 - Best Deals'}</h1>
          <p className='text-sm text-gray-500 mb-4'>{lang==='ar'?'تسوق اجمل المنتجات':'Shop top trending products'}</p>
          <div className='flex gap-3'>
            <input value={q} onChange={e=>setQ(e.target.value)} placeholder={lang==='ar'?'ابحث عن منتج...':'Search product...'} className='flex-1 p-2 border rounded' />
            <select value={sort} onChange={e=>setSort(e.target.value)} className='p-2 border rounded'>
              <option value=''>Sort</option>
              <option value='price_asc'>Price ↑</option>
              <option value='price_desc'>Price ↓</option>
            </select>
          </div>
        </div>
        <aside className='card'>
          <h3 className='font-semibold mb-2'>{lang==='ar'?'فلاتر':'Filters'}</h3>
          <div className='text-sm text-gray-500'>— demo filters —</div>
        </aside>
      </section>
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
        {filtered.map(p=> <ProductCard key={p.id} p={p} lang={lang} />)}
      </div>
    </div>
  )
}
