import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router';
import { useParams } from 'react-router';
import { useEffect } from 'react';
import 'sweetalert2/src/sweetalert2.scss'
import Swal from 'sweetalert2/dist/sweetalert2.js'


export default function AddFaq() {
let {id} = useParams();
let apiBaseUrl = import.meta.env.VITE_APIBASEURL;
  let navigate = useNavigate();

  let [formValue, setFormValue] = useState({
    question: "",
    answer: "",
    orderStatus: ""
  });

 let faqSave = (e) => {
  e.preventDefault();

if (!formValue.question || !formValue.answer || formValue.orderStatus ) {
    Swal.fire({
      icon: "warning",
      title: "Please fill all details",
      text: "Question, Answer and Order are required."
    });
    return; // Stop function here
  }






  if (id) {
    // Editing FAQ → confirm before saving
    Swal.fire({
      title: "Do you want to save the changes?",
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: "Save",
      denyButtonText: `Don't save`
    }).then((result) => {
      if (result.isConfirmed) {
        axios.put(`${apiBaseUrl}faqs/updatefaqs/${id}`, formValue)
          .then((res) => res.data)
          .then((finalRes) => {
            if (finalRes.status == 1) {
             Swal.fire({
            
            icon: "success",
            title: finalRes.msg,
            showConfirmButton: false,
            timer: 1500
          });
              setFormValue({
                question: "",
                answer: "",
                orderStatus: ""
              });
              setTimeout(() => {
                navigate('/viewfaq');
              }, 2000);
            } else {
              Swal.fire({
                icon: "error",
                title: "Oops...",
                text: finalRes.errMessage || "Something went wrong!"
              });
            }
          })
          .catch(() => {
            Swal.fire({
              icon: "error",
              title: "Oops...",
              text: "Server error while updating FAQ"
            });
          });
      } else if (result.isDenied) {
        Swal.fire("Changes are not saved", "", "info");
      }
    });

  } else {
    // Adding new FAQ
    axios.post(`${apiBaseUrl}faqs/addfaqs`, formValue)
      .then((res) => res.data)
      .then((finalRes) => {
        if (finalRes.status == 1) {
          Swal.fire({
           
            icon: "success",
            title: finalRes.msg,
            showConfirmButton: false,
            timer: 1500
          });
          setFormValue({
            question: "",
            answer: "",
            orderStatus: ""
          });
          setTimeout(() => {
            navigate('/viewfaq');
          }, 2000);
        } else {
          Swal.fire({
            icon: "error",
            title: "Oops...",
            text: finalRes.errMessage || "Something went wrong!"
          });
        
        }
      })
      .catch(() => {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Server error while adding FAQ"
        });
      });
  }
};


  let getValueOrSetValue = (e) => {
    let obj = { ...formValue };
    let inputName = e.target.name;
    let inputValue = e.target.value;
    obj[inputName] = inputValue;
    setFormValue(obj);
  }


  let funObj = id ? "Edit Faq" : "Add Faq";

useEffect(() => {

 setFormValue({
    question: "",
    answer: "",
    orderStatus: ""
        });



if(id){
  axios.get(`${apiBaseUrl}faqs/editfaq/${id}`)
.then((res) => res.data)
    .then((FinalRes) => {
   console.log(FinalRes)
    setFormValue({
          question: FinalRes.faqData.question,
         
          answer: FinalRes.faqData.answer,
           orderStatus: FinalRes.faqData.orderStatus
        });
  

    }
)

}

},[id])













  return (
    <div> <section className='p-5 h-screen bg-gray-100'>
    <div className='border-y-2 border-gray-400  font-bold p-4 text-[20px]'>
<p>Home
/
{funObj}</p>
</div>
  
  <div className='border border-gray-300 rounded-md mt-4 overflow-hidden'>
    
    {/* Header */}
    <div className='bg-gray-100 p-4 border-b border-gray-300'>
      <h2 className='text-2xl font-bold'>{funObj}</h2>
    </div>

   
      <form onSubmit={faqSave}>
      <div className='p-3'>
        
        <label className='block font-bold mb-2'>Question</label>
        <input 
          type='text' 
          name='question'
          value={formValue.question}
          onChange={getValueOrSetValue}
          
          placeholder='Question' 
          className='w-full border border-gray-300 rounded-md  p-3 mb-6 focus:outline-none focus:border-purple-500'
        />
         <label className='block font-bold mb-2'>Answer</label>
         <textarea
          name='answer'
          value={formValue.answer}
          onChange={getValueOrSetValue}
          placeholder='Answer' 
          className='w-full border border-gray-300 rounded-md  p-3 mb-6 focus:outline-none focus:border-purple-500'
        />

        
        <label className='block font-bold mb-2'>Order</label>
        <input 
          type='number' 
          name='orderStatus'
          value={formValue.orderStatus}
          onChange={getValueOrSetValue}
          placeholder='Order' 
          className='border border-gray-300 rounded-md w-full p-3 focus:outline-none focus:border-purple-500'
        />
        <div ><button type='submit' className='mt-4  bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700'>
          {funObj}
        </button></div>
       <ToastContainer />
      </div>
      </form>
    </div>
 
</section></div>
  )
}
