import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useCart } from './cartContext'
export default function Layout({children}){
  const [lang, setLang] = useState('ar')
  const [dark, setDark] = useState(false)
  const { cart } = useCart()
  useEffect(()=>{
    document.documentElement.lang = lang === 'ar' ? 'ar' : 'en'
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    if(dark) document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
  },[lang,dark])
  return (
    <div className='min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100'>
      <header className='p-4 flex items-center justify-between border-b dark:border-gray-700'>
        <div className='flex items-center gap-3'>
          <div className='text-2xl font-extrabold'>ABQE4</div>
          <div className='text-sm text-gray-500 dark:text-gray-400'>متجر فشيخ</div>
        </div>
        <div className='flex items-center gap-3'>
          <Link href='/'><a className='text-sm'>Home</a></Link>
          <Link href='/wishlist'><a className='text-sm'>Wishlist</a></Link>
          <Link href='/checkout'><a className='text-sm'>Checkout</a></Link>
          <button className='btn' onClick={()=>setDark(!dark)}>{dark? 'Light':'Dark'}</button>
          <button className='btn' onClick={()=>setLang(lang==='ar'?'en':'ar')}>{lang==='ar'?'EN':'AR'}</button>
          <Link href='/cart'><a className='relative inline-block'>
            <svg xmlns='http://www.w3.org/2000/svg' className='h-6 w-6 inline' fill='none' viewBox='0 0 24 24' stroke='currentColor'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M3 3h2l.4 2M7 13h10l4-8H5.4' /></svg>
            <span className='absolute -top-2 -right-2 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center'>{cart.length}</span>
          </a></Link>
        </div>
      </header>
      <main className='p-6 max-w-6xl mx-auto'>{children}</main>
      <footer className='p-4 text-center text-sm text-gray-500 dark:text-gray-400 border-t dark:border-gray-800'>
        © ABQE4 {new Date().getFullYear()} - Made with ❤️
      </footer>
    </div>
  )
}
