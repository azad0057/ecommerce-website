import React, { createContext, useEffect, useState } from 'react'
import Cookies from "js-cookie"
export let loginContext = createContext()

export default function MainContext({children}) {


let [id, setId]= useState(Cookies.get('ID') ?? '')


useEffect(()=>{
Cookies.set('ID', id)

},[id])


let Obj = {id, setId}





  return (
    <loginContext.Provider value={Obj}>
        
{children}

    </loginContext.Provider>
  )
}
