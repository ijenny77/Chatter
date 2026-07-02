import React from 'react'

const Input = ({className,value,name,type,placeholder,onChange}) => {
  return (
    <input type={type} className={`px-4 py-2 rounded-md w-fit ${className}`} value={value} name={name} placeholder={placeholder} onChange={onChange} />
  )
}

export default Input