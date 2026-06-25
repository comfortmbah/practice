
import { useNavigate } from 'react-router-dom'

const Contacts = () => {

  const navigate = useNavigate();

  return (
    <div>
        <h1 className='text-3xl font-bold mb-4 max-w-md'>Contacts Page</h1>
        <div className='flex gap-3 w-full items-center justify-center' >
          <button 
            onClick={() => navigate('info')}
            className='border-none bg-gray-600 text-white rounded-2xl text-sm p-2 mb-2'
            >
              Contact Info
          </button>
          <button 
            onClick={() => navigate('form')}
            className='border-none bg-gray-600 text-white rounded-2xl text-sm p-2 mb-2'
            >
              Contact Form
          </button>
        </div>
    </div>
  )
}

export default Contacts