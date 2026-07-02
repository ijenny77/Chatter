import React from 'react'

const Button = ({className,children,onClick}) => {
  return (
    <Button className={className} onClick={onClick}>{children}</Button>
  )
}

export default Button