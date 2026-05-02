import React, { useContext, useEffect } from 'react'
import Header from './Header'
import Footer from './Footer'
import SideBar from './SideBar'
import { Outlet, useNavigate } from 'react-router'
import { loginContext } from '../context/MainContext'

export default function Layout() {

const { id, setId } = useContext(loginContext)



 let navigate = useNavigate()
  useEffect(() => {
    if (id == '' || id == null || id == undefined) {
      navigate('/')
    }
    else{
      console.log(id);
      //Api Id backend ke pass
      
      
    }
  }, [id])




  return (
    <section className="grid grid-cols-[18%_auto] h-screen overflow-hidden">
      <aside>
        <SideBar />
      </aside>
      <div className="flex flex-col h-screen overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
        <Footer />
      </div>
    </section>
  )
}

