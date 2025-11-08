import React from 'react'

const Input = ({placeHolder,value,onChange,type}) => {
  return (
    <div>
      
        <input className='w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500' placeholder={placeHolder} value={value} onChange={onChange} type={type} />



    </div>
  )
}

export default Input
