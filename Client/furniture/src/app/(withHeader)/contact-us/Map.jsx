"use client"
import axios from 'axios';
import React, { useEffect, useState } from 'react'

export default function Map() {


  const [companyInfo, setCompanyInfo] = useState([]);
  let apiBaseurl = process.env.NEXT_PUBLIC_API_URL;
  
   let companyData = ()=>{
    
    axios.get(`${apiBaseurl}/webcompany/viewwebcompany`)
    .then((response)=>{
      let finalRes = response.data;
      if(finalRes.status===1){
        setCompanyInfo(finalRes.companyData)
      }
    })
    .catch((error)=>{
      console.error("Error fetching company data:", error);
    
    
    
    
    }
    )}
    
    
    useEffect(()=>{
    companyData()
    },[])

  return (
     <>
    <section>

        <div className='max-w-[1320px] mx-auto my-10 px-4'>
{
  companyInfo.map((info, index)=>(
  <iframe src={info.mapUrl} key={index} className='w-full h-120'></iframe>
  ))
}

        </div>
    </section>
    
    </>
  )
}
