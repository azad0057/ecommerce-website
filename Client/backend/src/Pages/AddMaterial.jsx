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

export default function Addmaterial() {
  let { id } = useParams();
  let apiBaseUrl=import.meta.env.VITE_APIBASEURL;
  let navigate=useNavigate();

  let [formValue, setFormValue] = useState({
    materialName: "",
    materialOrder: ""
  });

  let MaterialSave = (e) => {
  e.preventDefault();

 if (!formValue.materialName || !formValue.materialOrder) {
    Swal.fire({
      icon: "warning",
      title: "Please fill all details",
      text: "Material Name and Order are required."
    });
    return; // Stop function here
  }




  if (id) {
    // Editing material → confirm before saving
    Swal.fire({
      title: "Do you want to save the changes?",
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: "Save",
      denyButtonText: `Don't save`
    }).then((result) => {
      if (result.isConfirmed) {
        axios.put(`${apiBaseUrl}material/updatematerial/${id}`, formValue)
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
                materialName: "",
                materialOrder: ""
              });
              setTimeout(() => {
                navigate('/viewmaterial');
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
              text: "Server error while updating material"
            });
          });
      } else if (result.isDenied) {
        Swal.fire("Changes are not saved", "", "info");
      }
    });

  } else {
    // Adding new material
    axios.post(`${apiBaseUrl}material/addmaterial`, formValue)
      .then((res) => res.data)
      .then((finalRes) => {
        if (finalRes.status == 1) {
          Swal.fire({
            // position: "top-end",
            icon: "success",
            title: finalRes.msg,
            showConfirmButton: false,
            timer: 1500
          });
          setFormValue({
            materialName: "",
            materialOrder: ""
          });
          setTimeout(() => {
            navigate('/viewmaterial');
          }, 2000);
        } else {
          Swal.fire({
            icon: "error",
            title: "Oops...",
            text: finalRes.errMessage || "Something went wrong!"
          });
          toast.error(finalRes.errMessage);
        }
      })
      .catch(() => {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Server error while adding material"
        });
      });
  }
};

  let getValurorsetvalue = (e) => {
    let obj={ ...formValue};
    let inputName=e.target.name;
    let inputValue=e.target.value;
    obj[inputName]=inputValue;
    setFormValue(obj);
  }

let funObj = id ? "Edit Material" : "Add Material";

useEffect(() => {

setFormValue({
          materialName: "",
      
          materialOrder: ""
        });




if(id){
  axios.get(`${apiBaseUrl}material/editmaterial/${id}`)
.then((res) => res.data)
    .then((FinalRes) => {
   
    setFormValue({
          materialName: FinalRes.materialData.materialName,
         
          materialOrder: FinalRes.materialData.materialOrder
        });
  

    }
)

}


},[id])




  
  

  return (
    <section className='p-5 h-screen bg-gray-100'>
    <div className='border-y-2 border-gray-400  font-bold p-4 text-[20px]'>
  <p>Home
/
{funObj}</p>
</div>


<div  className='rounded-md my-5 border border-gray-500 '>
  <div className='border-b border-gray-500 bg-gray-100 overflow-hidden'>
    <h2 className="font-bold text-[25px] p-3">{funObj}</h2>
    </div>
<form onSubmit={MaterialSave}>
<div className='p-2 mb-4'> 
<label className=' font-bold'>Material Name</label>
<input type='text' onChange={getValurorsetvalue} value={formValue.materialName} placeholder='Enter Material Name' name='materialName' className='border-2 border-gray-300  w-full p-3  rounded-lg'/>
<ToastContainer />
</div>



<div className='p-2 mb-4'> 
<label className=' font-bold'>Order</label>
<input type='number' onChange={getValurorsetvalue} value={formValue.materialOrder} placeholder='Enter Order' name='materialOrder' className='border-2 border-gray-300 w-full p-3  rounded-lg'/>
</div>

<div className='p-2 mb-4'>

<button type='submit' className="bg-purple-600 text-white px-4 py-2 rounded-lg ">{funObj}</button>
   </div>

   

</form>










  </div>
  
  </section>

  )
}
