import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify';
import { Link } from 'react-router';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router';
import { useParams } from 'react-router';
import { useEffect } from 'react';
import 'sweetalert2/src/sweetalert2.scss'
import Swal from 'sweetalert2/dist/sweetalert2.js'


export default function AddCountry() {
  let {id} =useParams();
  let apiBaseUrl = import.meta.env.VITE_APIBASEURL;
  let navigate = useNavigate();

  let [formValue, setFormValue] = useState({
    countryName: "",
    countryOrder: ""
  });

  let CountrySave = (e) => {
  e.preventDefault();

 if (!formValue.countryName || !formValue.countryOrder) {
    Swal.fire({
      icon: "warning",
      title: "Please fill all details",
      text: "Country Name and Order are required."
    });
    return; // Stop function here
  }


  if (id) {
    // Editing: confirm before saving
    Swal.fire({
      title: "Do you want to save the changes?",
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: "Save",
      denyButtonText: `Don't save`
    }).then((result) => {
      if (result.isConfirmed) {
        axios.put(`${apiBaseUrl}country/updatecountry/${id}`, formValue)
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
                countryName: "",
                countryOrder: ""
              });
              setTimeout(() => {
                navigate('/viewcountry');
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
              text: "Server error while updating country"
            });
          });
      } else if (result.isDenied) {
        Swal.fire("Changes are not saved", "", "info");
      }
    });

  } else {
    // Adding new country
    axios.post(`${apiBaseUrl}country/addcountry`, formValue)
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
            countryName: "",
            countryOrder: ""
          });
          setTimeout(() => {
            navigate('/viewcountry');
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
          text: "Server error while adding country"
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



  let funObj = id ? "Edit Country" : "Add Country";

useEffect(() => {

setFormValue({
          countryName: "",
      
          countryOrder: ""
        });



if(id){
  axios.get(`${apiBaseUrl}country/editcountry/${id}`)
.then((res) => res.data)
    .then((FinalRes) => {
   
    setFormValue({
          countryName: FinalRes.countryData.countryName,
         
          countryOrder: FinalRes.countryData.countryOrder
        });
  

    }
)

}


},[id])

  return (
    <div className="p-5 h-screen bg-gray-100">
      <div className="border-y-2 border-gray-400 font-bold p-4 text-[20px]">
        <p>Home {funObj}</p>
      </div>

      {/* Card Container */}
      <div className="border border-gray-300 rounded-md mt-4 overflow-hidden">
        {/* Header */}
        <div className="bg-gray-100 p-4 border-b border-gray-300">
          <h2 className="text-2xl font-bold">{funObj}</h2>
        </div>

        <form onSubmit={CountrySave}>
          <div className='p-3'>
            {/* Country Name */}
            <label className="block font-bold mb-2">Country Name</label>
            <input
              type="text"
              onChange={getValueOrSetValue}
              name='countryName'
              value={formValue.countryName}
              placeholder="Title Name"
              className="w-full border border-gray-300 rounded-md p-3 mb-6 focus:outline-none focus:border-purple-500"
            />

            {/* Order */}
            <label className="block font-bold mb-2">Order</label>
            <input
              type="number"
              onChange={getValueOrSetValue}
              placeholder="Order"
              name='countryOrder'
              value={formValue.countryOrder}
              className="border border-gray-300 rounded-md w-full p-3 focus:outline-none focus:border-purple-500"
            />

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                className="mt-4 bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700"
              >
                {funObj}
              </button>
            </div>
          </div>
        </form>
      </div>

      <ToastContainer />
    </div>
  )
}
