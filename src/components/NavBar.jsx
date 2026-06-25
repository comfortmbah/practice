 
import react from '../assets/react.svg'
import { NavLink, replace, useNavigate } from 'react-router-dom'

const NavBar = () => {

    const navigate = useNavigate();
    const linkClass = ({ isActive }) => `py-1.25 px-2.5 my-0 mx-2.5 ${ isActive ? 'text-red-300' : 'text-gray-700'}`;

    return (
    <div className='w-full flex items-center justify-between py-4 px-2 '>
        <img src={react} alt="" width='{130px}' />
        <ul className='px-8 py-2.5 rounded-[30px] shadow-lg flex'>
            <li><NavLink to={'/'} className={linkClass}>Home</NavLink></li>
            <li><NavLink to={'products'} className={linkClass}>Products</NavLink></li>
            <li><NavLink to={'about'} className={linkClass}>About</NavLink></li>
            <li><NavLink to={'contacts'} className={linkClass}>Contacts</NavLink></li>
            <li><NavLink to={'jobs'} className={linkClass}>Jobs</NavLink></li>
        </ul>          
        <button 
          onClick={() => navigate('contacts', {replace: true})}
          className='bg-black text-white border-none outline-none px-6.25 py-3 rounded-3xl text-[16px] cursor-pointer'
          > 
            Get Started
        </button>
    </div>
  )  
}

export default NavBar