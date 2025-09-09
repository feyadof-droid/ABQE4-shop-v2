import { useState, useEffect } from 'react'
export default function Toast({message, show}){
  if(!show) return null
  return (
    <div className='fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-4 py-2 rounded shadow'>
      {message}
    </div>
  )
}
