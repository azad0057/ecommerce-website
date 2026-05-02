import React, { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'


import { useNavigate } from 'react-router';
import { useParams } from 'react-router';
import 'sweetalert2/src/sweetalert2.scss'
import Swal from 'sweetalert2/dist/sweetalert2.js'

export default function AddColor() {
let { id } = useParams();
  let apiBaseUrl=import.meta.env.VITE_APIBASEURL;
  let navigate=useNavigate();


  let [formValue, setFormValue] = useState({
    colorName: "",
    colorCode: "",
    colorOrder: ""
  });

  let ColorSave = (e) => {
    
  e.preventDefault();

  if (!formValue.colorName || !formValue.colorCode || !formValue.colorOrder) {
    Swal.fire({
      icon: "warning",
      title: "Please fill all details",
      text: "Color Name, Color Code, and Order are required."
    });
    return; // Stop function here
  }

  if (id) {
    // If editing, confirm before updating
    Swal.fire({
      title: "Do you want to save the changes?",
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: "Save",
      denyButtonText: `Don't save`
    }).then((result) => {
      if (result.isConfirmed) {
        axios.put(`${apiBaseUrl}colour/updatecolour/${id}`, formValue)
          .then((res) => res.data)
          .then((finalRes) => {
            if (finalRes.status == 1) {
              Swal.fire("Saved!", "", "success");
              setFormValue({
                colorName: "",
                colorCode: "",
                colorOrder: ""
              });
              setTimeout(() => {
                navigate('/viewcolor');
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
              text: "Server error while updating color"
            });
          });
      } else if (result.isDenied) {
        Swal.fire("Changes are not saved", "", "info");
      }
    });

  } else {
    // Add new color
    axios.post(`${apiBaseUrl}colour/addcolour`, formValue)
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
            colorName: "",
            colorCode: "",
            colorOrder: ""
          });
          setTimeout(() => {
            navigate('/viewcolor');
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
          text: "Server error while adding color"
        });
      });
  }
};
  

  let getValurorsetvalue = (e) => {
    let obj={ ...formValue}; 
    // obj[e.target.name]=e.target.value;
    // setFormValue(obj);
    let inputName=e.target.name;
    let inputValue=e.target.value;
    obj[inputName]=inputValue;
    setFormValue(obj);

  }

let funObj = id ? "Edit Color" : "Add Color";

useEffect(() => {

 setFormValue({
          colorName: "",
          colorCode: "",
          colorOrder: ""
        });




if(id){
  axios.get(`${apiBaseUrl}colour/editcolour/${id}`)
.then((res) => res.data)
    .then((FinalRes) => {
   console.log(FinalRes)
    setFormValue({
          colorName: FinalRes.colorData.colorName,
          colorCode: FinalRes.colorData.colorCode,
          colorOrder: FinalRes.colorData.colorOrder
        });
  

    }
)





}

},[id])




  return (
    <section className='p-1 h-screen bg-gray-100'>
   <div className="border-y-2 border-gray-400 p-4  font-bold text-[20px]">
  <p>Home
/
{funObj}</p>
</div>

<div  className='rounded-md my-5 border border-gray-500 '>
  <div className='border-b border-gray-500 bg-gray-100 overflow-hidden'>
    <h2 className="font-bold text-[25px] p-3">{funObj}</h2>
    </div>
<form onSubmit={ColorSave} className='p-3'>
<div className='p-2 mb-4'> 
<label className=' font-bold'>Color Name</label>
<input type='text' 
onChange={getValurorsetvalue}
value={formValue.colorName} placeholder='Enter Colour Name' name='colorName' className='border-2 border-gray-300  w-full p-3  rounded-lg'/>
 
</div>
<div className='flex flex-col p-2 mb-4'> 
<label className=' font-bold '>Color Code</label>
<input type='color' onChange={getValurorsetvalue}   value={formValue.colorCode}  name='colorCode' className=' w-[140px] h-[140px] p-0   cursor-pointer'/>

</div>


<div className='p-2 mb-4'> 
<label className=' font-bold'>Order</label>
<input type='number'  onChange={getValurorsetvalue} value={formValue.colorOrder} placeholder='Enter Order' name='colorOrder' className='border-2 border-gray-300 w-full p-3  rounded-lg'/>
</div>

<div className='p-2 mb-4'>

<button 

type="submit" className="bg-purple-600 text-white px-4 py-2 rounded-lg ">  

{funObj}
</button>

   </div>

</form>















  </div>
  </section>




  )
}
