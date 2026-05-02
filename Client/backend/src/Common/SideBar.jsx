import React, { useState } from 'react'
import { MdSpaceDashboard } from 'react-icons/md'
import { Link, NavLink } from 'react-router'
import { FaUserAlt } from "react-icons/fa"
import { IoIosArrowDown } from "react-icons/io";
import { IoIosArrowUp } from "react-icons/io"
import { FaMessage } from "react-icons/fa6"
import { MdInvertColors } from "react-icons/md";
import { LuCircleDot } from "react-icons/lu";
import { FaArrowsAlt } from "react-icons/fa";
import { CgMenuLeft } from "react-icons/cg";
import { FaShoppingBag } from "react-icons/fa";
import { CgTimer } from "react-icons/cg";
import { PiNotePencilFill } from "react-icons/pi";
import { BiSliderAlt } from "react-icons/bi";
import { FaLocationArrow } from "react-icons/fa";
import { FaUserPen } from "react-icons/fa6";
import { FcFaq } from "react-icons/fc";
import { GrNotes } from "react-icons/gr";







export default function SideBar() {

  let [ShowMenu, setShowMenu] = useState(0)
  return (
    <div className='border-1 border-gray-700 h-screen overflow-y-scroll bg-blue-700 text-white'>
      
      <figure className='py-3 bg-gray-50 '>
        <img src="https://www.wscubetech.com/images/wscube-tech-logo-2.svg" className='mx-auto pb-4  ' alt="" />
        <div className='p-3 text-black '><hr className="border-2 border-black  " /></div>
      </figure>
     


      <ul className='font-bold text-[18px]'>
        <li>
          <NavLink to={'/dashboard'} className={({ isActive }) => `flex items-center gap-2 p-3 ${isActive ? 'bg-red-700 text-white' : ''}`} >
          <span className='text-[24px] '> <MdSpaceDashboard /> </span>
            Dashboard
          </NavLink>
        </li>

        <li>
          < NavLink onClick={() => setShowMenu(ShowMenu == 1 ? '0' : '1')} className={({ isActive }) => `flex items-center gap-2 p-3 relative ${isActive ? 'bg-blue-700 text-white' : ''}`} >
            <span className='text-[20px] '> <FaUserAlt /></span>
            User <span className='absolute top-4 right-3 text-[25px] '>{ShowMenu == 1 ? <IoIosArrowUp /> : <IoIosArrowDown />}</span>
          </NavLink>

          <ul className={` ${ShowMenu == 1 ? '' : 'hidden'}`}>
            <li>
              <NavLink to={'/viewuser'} className={({ isActive }) => `flex items-center gap-2 p-3 ${isActive ? 'bg-red-700 text-white' : ''}`} >
                <LuCircleDot />
                View User
              </NavLink>
            </li>
          </ul>
        </li>


        <li>
          < NavLink onClick={() => setShowMenu(ShowMenu == 2 ? '0' : '2')} className='flex items-center gap-1 p-2 relative' >
          <span className='text-[27px] '> <MdInvertColors /></span>
            Colors <span className='absolute top-4 right-3 text-[25px]'>{ShowMenu == 2 ? <IoIosArrowUp /> : <IoIosArrowDown />}</span>
          </NavLink>

          <ul className={` ${ShowMenu == 2 ? '' : 'hidden'}`}>
            <li>
              <NavLink to={'/addcolor'} className={({ isActive }) => `flex items-center gap-2 p-3 ${isActive ? 'bg-red-700 text-white' : ''}`} >
                <LuCircleDot />
                Add Colors
              </NavLink>
            </li>

            <li>
              <NavLink to={'/viewcolor'} className={({ isActive }) => `flex items-center gap-2 p-3 ${isActive ? 'bg-red-700 text-white' : ''}`} >
                <LuCircleDot />
                View Colors
              </NavLink>
            </li>

          </ul>
        </li>


        <li>
          < NavLink onClick={() => setShowMenu(ShowMenu == 3 ? '0' : '3')} className='flex items-center gap-2 p-3 relative' >
            <span className='text-[18px]'><FaMessage /></span>
            Enquirys <span className='absolute top-4 right-3 text-[25px]'>{ShowMenu == 3 ? <IoIosArrowUp /> : <IoIosArrowDown />}</span>
          </NavLink>

          <ul className={` ${ShowMenu == 3 ? '' : 'hidden'}`}>
            <li>
              <NavLink to={'/contactenquiry'} className={({ isActive }) => `flex items-center gap-2 p-3 ${isActive ? 'bg-red-700 text-white' : ''}`} >
                <LuCircleDot />
                Contact Enquirys
              </NavLink>
            </li>

            <li>
              <NavLink to={'/newsletters'} className={({ isActive }) => `flex items-center gap-2 p-3 ${isActive ? 'bg-red-700 text-white' : ''}`} >
                <LuCircleDot />
                Newsletters
              </NavLink>
            </li>

          </ul>
        </li>


        <li>
          < NavLink onClick={() => setShowMenu(ShowMenu == 4 ? '0' : '4')} className='flex items-center gap-2 p-3 relative' >
          <span className='text-[23px] '><FaArrowsAlt /></span>
            Materials <span className='absolute top-4 right-3 text-[25px]'>{ShowMenu == 4 ? <IoIosArrowUp /> : <IoIosArrowDown />}</span>
          </NavLink>

          <ul className={` ${ShowMenu == 4 ? '' : 'hidden'}`}>
            <li>
              <NavLink to={'/addmaterial'} className={({ isActive }) => `flex items-center gap-2 p-3 ${isActive ? 'bg-red-700 text-white' : ''}`} >
                <LuCircleDot />
                Add Materials
              </NavLink>
            </li>

            <li>
              <NavLink to={'/viewmaterial'} className={({ isActive }) => `flex items-center gap-2 p-3 ${isActive ? 'bg-red-700 text-white' : ''}`} >
                <LuCircleDot />
                View Materials
              </NavLink>
            </li>

          </ul>
        </li>

        <li>
          < NavLink onClick={() => setShowMenu(ShowMenu == 5 ? '0' : '5')} className='flex items-center gap-2 p-3 relative' >
          <span className='text-[26px]'> <CgMenuLeft /></span>
            Parent Categorys <span className='absolute top-4 right-3 text-[25px]'>{ShowMenu == 5 ? <IoIosArrowUp /> : <IoIosArrowDown />}</span>
          </NavLink>

          <ul className={` ${ShowMenu == 5 ? '' : 'hidden'}`}>
            <li>
              <NavLink to={'/addparentcategorys'} className={({ isActive }) => `flex items-center gap-2 p-3 ${isActive ? 'bg-red-700 text-white' : ''}`} >
                <LuCircleDot />
                Add Categorys
              </NavLink>
            </li>

            <li>
              <NavLink to={'/viewparentcategorys'} className={({ isActive }) => `flex items-center gap-2 p-3 ${isActive ? 'bg-red-700 text-white' : ''}`} >
                <LuCircleDot />
                View Categorys
              </NavLink>
            </li>

          </ul>
        </li>

        <li>
          < NavLink onClick={() => setShowMenu(ShowMenu == 6 ? '0' : '6')} className='flex items-center gap-2 p-3 relative' >
          <span className='text-[26px]'> <CgMenuLeft /></span>
            Sub Categorys <span className='absolute top-4 right-3 text-[25px]'>{ShowMenu == 6 ? <IoIosArrowUp /> : <IoIosArrowDown />}</span>
          </NavLink>

          <ul className={` ${ShowMenu == 6 ? '' : 'hidden'}`}>
            <li>
              <NavLink to={'/addsubcategorys'} className={({ isActive }) => `flex items-center gap-2 p-3 ${isActive ? 'bg-red-700 text-white' : ''}`} >
                <LuCircleDot />
                Add Sub Categorys
              </NavLink>
            </li>

            <li>
              <NavLink to={'/viewsubcategorys'} className={({ isActive }) => `flex items-center gap-2 p-3 ${isActive ? 'bg-red-700 text-white' : ''}`} >
                <LuCircleDot />
                View Sub Categorys
              </NavLink>
            </li>

          </ul>
        </li>
        <li>
          < NavLink onClick={() => setShowMenu(ShowMenu == 7 ? '0' : '7')} className='flex items-center gap-2 p-3 relative' >
          <span className='text-[26px]'> <CgMenuLeft /></span>
            Sub Sub Categorys <span className='absolute top-4 right-3 text-[25px]'>{ShowMenu == 7 ? <IoIosArrowUp /> : <IoIosArrowDown />}</span>
          </NavLink>

          <ul className={` ${ShowMenu == 7 ? '' : 'hidden'}`}>
            <li>
              <NavLink to={'/addsubsubcategorys'} className={({ isActive }) => `flex items-center gap-2 p-3 ${isActive ? 'bg-red-700 text-white' : ''}`} >
                <LuCircleDot />
                Add Sub Sub Categorys
              </NavLink>
            </li>

            <li>
              <NavLink to={'/viewsubsubcategorys'} className={({ isActive }) => `flex items-center gap-2 p-3 ${isActive ? 'bg-red-700 text-white' : ''}`} >
                <LuCircleDot />
                View Sub Sub Categorys
              </NavLink>
            </li>

          </ul>
        </li>

        <li>
          < NavLink onClick={() => setShowMenu(ShowMenu == 8 ? '0' : '8')} className='flex items-center gap-2 p-3 relative' >
            <span className='text-[21px] pl-0'><FaShoppingBag /></span>
            Products <span className='absolute top-4 right-3 text-[25px]'>{ShowMenu == 8 ? <IoIosArrowUp /> : <IoIosArrowDown />}</span>
          </NavLink>

          <ul className={` ${ShowMenu == 8 ? '' : 'hidden'}`}>
            <li>
              <NavLink to={'/addproduct'} className={({ isActive }) => `flex items-center gap-2 p-3 ${isActive ? 'bg-red-700 text-white' : ''}`} >
                <LuCircleDot />
                Add Products
              </NavLink>
            </li>

            <li>
              <NavLink to={'/viewproduct'} className={({ isActive }) => `flex items-center gap-2 p-3 ${isActive ? 'bg-red-700 text-white' : ''}`} >
                <LuCircleDot />
                View Products
              </NavLink>
            </li>

          </ul>
        </li>


        <li>
          < NavLink onClick={() => setShowMenu(ShowMenu == 9 ? '0' : '9')} className='flex items-center gap-2 p-3 relative' >
          <span className='text-[26px]'><CgTimer /></span>
            Why Choose Us <span className='absolute top-4 right-3 text-[25px]'>{ShowMenu == 9 ? <IoIosArrowUp /> : <IoIosArrowDown />}</span>
          </NavLink>

          <ul className={` ${ShowMenu == 9 ? '' : 'hidden'}`}>
            <li>
              <NavLink to={'/addwhychooseus'} className={({ isActive }) => `flex items-center gap-2 p-3 ${isActive ? 'bg-red-700 text-white' : ''}`} >
                <LuCircleDot />
                Add Why Choose Us
              </NavLink>
            </li>

            <li>
              <NavLink to={'/viewwhychooseus'} className={({ isActive }) => `flex items-center gap-2 p-3 ${isActive ? 'bg-red-700 text-white' : ''}`} >
                <LuCircleDot />
                View Why Choose Us
              </NavLink>
            </li>

          </ul>
        </li>



        <li>
          < NavLink onClick={() => setShowMenu(ShowMenu == 16 ? '0' : '16')} className='flex items-center gap-2 p-3 relative' >
          <span className='text-[26px]'><PiNotePencilFill /></span>
            Order <span className='absolute top-4 right-3 text-[25px]'>{ShowMenu == 16 ? <IoIosArrowUp /> : <IoIosArrowDown />}</span>
          </NavLink>

          <ul className={` ${ShowMenu == 16 ? '' : 'hidden'}`}>
            <li>
              <NavLink to={'/orders'} className={({ isActive }) => `flex items-center gap-2 p-3 ${isActive ? 'bg-red-700 text-white' : ''}`} >
                <LuCircleDot />
                Order
              </NavLink>
            </li>


          </ul>
        </li>


        <li>
          < NavLink onClick={() => setShowMenu(ShowMenu == 10 ? '0' : '10')} className='flex items-center gap-2 p-3 relative' >
          <span className='text-[24px]'><BiSliderAlt /></span>
            Sliders <span className='absolute top-4 right-3 text-[25px]'>{ShowMenu == 10 ? <IoIosArrowUp /> : <IoIosArrowDown />}</span>
          </NavLink>

          <ul className={` ${ShowMenu == 10 ? '' : 'hidden'}`}>
            <li>
              <NavLink to={'/addsliders'} className={({ isActive }) => `flex items-center gap-2 p-3 ${isActive ? 'bg-red-700 text-white' : ''}`} >
                <LuCircleDot />
                Add Slider
              </NavLink>
            </li>

            <li>
              <NavLink to={'/viewsliders'} className={({ isActive }) => `flex items-center gap-2 p-3 ${isActive ? 'bg-red-700 text-white' : ''}`} >
                <LuCircleDot />
                View Slider
              </NavLink>
            </li>

          </ul>
        </li>

        <li>
          < NavLink onClick={() => setShowMenu(ShowMenu == 11 ? '0' : '11')} className='flex items-center gap-2 p-3 relative' >
            <span className='text-[19px]'><FaLocationArrow /></span>
            Country <span className='absolute top-4 right-3 text-[25px]'>{ShowMenu == 11 ? <IoIosArrowUp /> : <IoIosArrowDown />}</span>
          </NavLink>

          <ul className={` ${ShowMenu == 11 ? '' : 'hidden'}`}>
            <li>
              <NavLink to={'/addcountry'} className={({ isActive }) => `flex items-center gap-2 p-3 ${isActive ? 'bg-red-700 text-white' : ''}`} >
                <LuCircleDot />
                Add Country
              </NavLink>
            </li>

            <li>
              <NavLink to={'/viewcountry'} className={({ isActive }) => `flex items-center gap-2 p-3 ${isActive ? 'bg-red-700 text-white' : ''}`} >
                <LuCircleDot />
                View Country
              </NavLink>
            </li>

          </ul>
        </li>

        <li>
          < NavLink onClick={() => setShowMenu(ShowMenu == 12 ? '0' : '12')} className='flex items-center gap-2 p-3 relative' >
          <span className='text-[26px]'><FaUserPen /></span>
            Testimonials <span className='absolute top-4 right-3 text-[25px]'>{ShowMenu == 12 ? <IoIosArrowUp /> : <IoIosArrowDown />}</span>
          </NavLink>

          <ul className={` ${ShowMenu == 12 ? '' : 'hidden'}`}>
            <li>
              <NavLink to={'/addtestimonials'} className={({ isActive }) => `flex items-center gap-2 p-3 ${isActive ? 'bg-red-700 text-white' : ''}`} >
                <LuCircleDot />
                Add Testimonials
              </NavLink>
            </li>

            <li>
              <NavLink to={'/viewtestimonials'} className={({ isActive }) => `flex items-center gap-2 p-3 ${isActive ? 'bg-red-700 text-white' : ''}`} >
                <LuCircleDot />
                View Testimonials
              </NavLink>
            </li>

          </ul>
        </li>


        <li>
          < NavLink onClick={() => setShowMenu(ShowMenu == 13 ? '0' : '13')} className='flex items-center gap-2 p-3 relative' >
          <span className='text-[30px]'><FcFaq /></span>
            Faq <span className='absolute top-4 right-3 text-[25px]'>{ShowMenu == 13 ? <IoIosArrowUp /> : <IoIosArrowDown />}</span>
          </NavLink>

          <ul className={` ${ShowMenu == 13 ? '' : 'hidden'}`}>
            <li>
              <NavLink to={'/addFaq'} className={({ isActive }) => `flex items-center gap-2 p-3 ${isActive ? 'bg-red-700 text-white' : ''}`} >
                <LuCircleDot />
                Add Faq
              </NavLink>
            </li>

            <li>
              <NavLink to={'/viewFaq'} className={({ isActive }) => `flex items-center gap-2 p-3 ${isActive ? 'bg-red-700 text-white' : ''}`} >
                <LuCircleDot />
                View Faq
              </NavLink>
            </li>

          </ul>
        </li>




        <li>
          < NavLink onClick={() => setShowMenu(ShowMenu == 14 ? '0' : '14')} className='flex items-center gap-2 p-3 relative' >
          <span className='text-[24px]'><GrNotes /></span>
            Terms & Conditions <span className='absolute top-4 right-3 text-[25px]'>{ShowMenu == 14 ? <IoIosArrowUp /> : <IoIosArrowDown />}</span>
          </NavLink>

          <ul className={` ${ShowMenu == 14 ? '' : 'hidden'}`}>
            <li>
              <NavLink to={'/contactenquiry'} className={({ isActive }) => `flex items-center gap-2 p-3 ${isActive ? 'bg-red-700 text-white' : ''}`} >
                <LuCircleDot />
                Add Terms & Conditions
              </NavLink>
            </li>



          </ul>
        </li>















      </ul>






    </div>
  )
}
