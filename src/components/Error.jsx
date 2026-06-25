import React from 'react'
import { useNavigate, useRouteError } from 'react-router-dom'

const Error = () => {
  
  const error = useRouteError();
  const navigate = useNavigate()

  return (
    <div>
        <h3 className='font-bold'>An error occurred.</h3>
        <p>{error.message}</p>
        <button className='bg-gray-700 text-white p-2.5 rounded-md' onClick={() => navigate('/')}>Go to Homepage</button>
    </div>
  )
}

export default Error