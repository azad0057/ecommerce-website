"use client"
import React from 'react'
 import {useState } from 'react'
 import {faqData} from './Faqdata'


export default function FaqContent({ Faq }) {

let [ question, setQuestion] = useState(0);

  return (
    <section className='py-5 '>

  <h1 className='text-center text-xl font-bold py-5'> Frequently Ask Questions</h1>

  <div className='max-w-[1320px]  mx-auto px-1'>
      
  {Faq.map((data, item)=>{
    return( 
      <div className='border-4 border-white' key={item}>
      <h3 onClick={() => setQuestion(item)} className='text-[#c49a82] text-xl p-3 bg-gray-200 relative'>{data.question} <span className='absolute right-[10px]'>+</span></h3>
      <p
              className={`text-black text-xl p-3 relative  ${
                question === item ? '' : 'hidden'
              }`}
            >
              {data.answer}
              <span className='absolute right-[10px]'>-</span>
            </p>
      </div>


    )

   })}

   </div>
  
</section>
  )
}
