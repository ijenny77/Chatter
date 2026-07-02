import React from 'react'
import Input from '../components/Input.jsx'
const LoginPage = () => {
  return (
    <div className='b-black w-fit mx-auto mt-40'>
        <p>Chatter</p>
        <p className='text-center'>WELCOME BACK</p>
        <p className='text-center mt-6 font-bold text-2xl mb-4'>Login</p>
        <div className='flex flex-col gap-6'>
            <label>Email</label>
            <Input type="text" placeholder="name@example.com" />
            <label>Password</label>
            <Input type="password" placeholder="......"></Input>
        </div>
    </div>
  )
}

export default LoginPage