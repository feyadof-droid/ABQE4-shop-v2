import { createContext, useContext, useEffect, useReducer } from 'react'
const CartContext = createContext()
const initial = { cart: [], wishlist: [] }
function reducer(state, action){
  switch(action.type){
    case 'INIT': return {...state, ...action.payload}
    case 'ADD': {
      const existing = state.cart.find(i=>i.id===action.payload.id)
      let cart
      if(existing){
        cart = state.cart.map(i=> i.id===action.payload.id ? {...i, qty: i.qty + action.payload.qty} : i)
      } else cart = [...state.cart, action.payload]
      localStorage.setItem('abqe4_cart', JSON.stringify(cart))
      return {...state, cart}
    }
    case 'REMOVE': {
      const cart = state.cart.filter(i=> i.id!==action.payload)
      localStorage.setItem('abqe4_cart', JSON.stringify(cart))
      return {...state, cart}
    }
    case 'CLEAR': {
      localStorage.removeItem('abqe4_cart')
      return {...state, cart: []}
    }
    case 'WISHLIST_ADD': {
      const exists = state.wishlist.find(i=>i.id===action.payload.id)
      let wishlist = exists ? state.wishlist : [...state.wishlist, action.payload]
      localStorage.setItem('abqe4_wishlist', JSON.stringify(wishlist))
      return {...state, wishlist}
    }
    default: return state
  }
}
export function CartProvider({children}){
  const [state, dispatch] = useReducer(reducer, initial)
  useEffect(()=>{
    const c = JSON.parse(localStorage.getItem('abqe4_cart')||'[]')
    const w = JSON.parse(localStorage.getItem('abqe4_wishlist')||'[]')
    dispatch({type:'INIT', payload:{cart:c, wishlist:w}})
  },[])
  return <CartContext.Provider value={{...state, dispatch}}>{children}</CartContext.Provider>
}
export const useCart = ()=> useContext(CartContext)
