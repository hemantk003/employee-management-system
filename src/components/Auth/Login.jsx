import React from 'react'

const Login = () => {
  return (
      <>
          <div>Login</div>
          
      <div className="flex h-screen w-screen items-center justify-center">
        <div className="border-2 border-emerald-600 rounded-xl p-20">
          <form className="flex flex-col items-center justify-center">
            <input required className="text-white outline-none bg-transparent border-2 border-emerald-500 py-3 px-5 text-xl rounded-full placeholder:text-gray-500" type="email" placeholder='enter email' />
            <input required className="text-white outline-none bg-transparent border-2 border-emerald-500 py-3 px-5 text-xl rounded-full placeholder:text-gray-500 mt-3" type="password" placeholder='enter password' />
            <button className="text-white outline-none bg-emerald-500 mt-4 py-3 px-5 text-xl rounded-full placeholder:text-white">Log-In</button>
        </form>
        </div>
          </div>
      </>
  )
}

export default Login