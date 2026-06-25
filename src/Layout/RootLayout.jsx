
import NavBar from '../components/NavBar'
import { Outlet } from 'react-router-dom'

const RootLayout = () => {
  return (
    <div className='p-2'>
        <NavBar />
        <div className='flex justify-center items-center w-full h-[80vh] '>
            <Outlet />
        </div>  
    </div>
  )
}

export default RootLayout