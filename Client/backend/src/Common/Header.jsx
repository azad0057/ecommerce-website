import React, { useContext, useState } from 'react'
import { GiHamburgerMenu } from "react-icons/gi";
import { Link } from 'react-router';
import { loginContext } from '../context/MainContext';

export default function Header() {
  let [chanchal,setChanchal]=useState(false)
  const { id, setId } = useContext(loginContext)


  return (
    <>
    <header className='bg-gray-100 relative'>
        <div className='flex justify-between items-center mx-3 p-4 shadow-lg rounded-lg bg-blue-600 '>
        <div className='flex justify-around items-center gap-3'>
        <div className='text-[24px] font-bold text-white'> <GiHamburgerMenu /> </div>
        <div className='text-[24px] font-bold text-white'> Dashboard </div>
        </div>
       
        
        <figure onClick={()=>setChanchal(!chanchal)}> <img src="https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500" className='w-[60px] h-[60px] center rounded-full items-center ' alt="" /></figure>
        </div>
{
chanchal? 
 

 <div className='w-[180px] p-3 bg-white absolute top-23 right-20'>
 
  <div className='text-blue-600 font-bold'>
  <Link to="/profile">Profile</Link>
</div>
  
         
          <div className='text-blue-600 font-bold'> <Link to="/companyprofile">Company Profile</Link></div>
          <div onClick={()=>setId('')}  className='text-blue-600 font-bold'>LogOut</div>
        </div>


:

''



}
        
      

    </header>

    </>
    
  )
}
