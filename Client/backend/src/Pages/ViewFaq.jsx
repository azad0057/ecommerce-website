  import React from 'react'
  import { FaFilter } from "react-icons/fa";
  import { BiSolidPencil } from "react-icons/bi";
  import { useState, useEffect } from 'react'
  import axios from 'axios'
 
  import { Link } from 'react-router';
  import { ToastContainer, toast } from 'react-toastify';
import ResponsivePagination from 'react-responsive-pagination';
import 'sweetalert2/src/sweetalert2.scss'
import Swal from 'sweetalert2/dist/sweetalert2.js'
import { MdFilterAltOff } from "react-icons/md";
import { MdFilterAlt } from "react-icons/md";
import { FaSearchengin } from "react-icons/fa";
  
  export default function ViewFaq() {
    let apiBaseUrl=import.meta.env.VITE_APIBASEURL;
     let [search, setSearch]= useState(false)
      let [faqData, setfaqData]=useState([]);
       let [ids, setIds] = useState([]);
        let [selectAllChecked, setSelectAllChecked] = useState(false);
        let [currentPage, setCurrentPage] =useState(1)
        let [totalPages, setTotalPages] = useState(0)
        let [limit, setLimit] = useState(5)
let [ titleSearch, setTitleSearch] = useState('')


    let fetchfaqData=()=>{

      axios.get(`${apiBaseUrl}faqs/viewfaqs`,{
    params:{
      page:currentPage,
      titleSearch,
      limit
    }
})
      .then((res) => res.data)
      .then((finalres) => {
        setfaqData(finalres.faqData);
        setTotalPages(finalres.totalPage);

      })
    }
    
    useEffect(() => {
      fetchfaqData();
    }, [currentPage, limit])
    



    let getCheckedValue=(e)=>{
if(e.target.checked){
  if(!ids.includes(e.target.value)){
 setIds([...ids, e.target.value]);

  }

}

else{
let filteredIds=ids.filter((item) => item != e.target.value);
setIds(filteredIds);


}
 setSelectAllChecked(!selectAllChecked);
}


let selectAll=(e)=>{
  if(e.target.checked){
    let arr=faqData.map((item) => item._id);
    setIds(arr);
  }else{
    setIds([]);
  }
}

useEffect(() => {

  if(ids.length == faqData.length && faqData.length > 0){
    setSelectAllChecked(true);
  }else{
    setSelectAllChecked(false);
  }
}, [ids])

let multiDelete = () => {
  if (ids.length >= 1) {
    Swal.fire({
      title: "Are you sure you want to delete selected FAQs?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete them!"
    }).then((result) => {
      if (result.isConfirmed) {
        axios.post(`${apiBaseUrl}faqs/multideletefaqs`, { ids })
          .then((res) => res.data)
          .then((finalres) => {
            fetchfaqData();
            setIds([]);
            Swal.fire({
              title: "Deleted!",
              text: "Selected FAQs have been deleted.",
              icon: "success"
            });
          })
          .catch(() => {
            Swal.fire("Error", "Something went wrong while deleting", "error");
          });
      }
    });
  } else {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Please select at least one record!",
      footer: '<a href="#">Why do I have this issue?</a>'
    });
  }
};


let statusUpdate = () => {
  if (ids.length >= 1) {
    Swal.fire({
      title: "Do you want to update the FAQ status?",
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: "Update",
      denyButtonText: `Don't update`
    }).then((result) => {
      if (result.isConfirmed) {
        axios.post(`${apiBaseUrl}faqs/statusupdate`, { ids })
          .then((res) => res.data)
          .then((finalres) => {
            fetchfaqData();
            setIds([]);
            Swal.fire("Updated!", "FAQ status has been updated successfully.", "success");
          })
          .catch(() => {
            Swal.fire("Error", "Something went wrong while updating", "error");
          });
      } else if (result.isDenied) {
        Swal.fire("Changes are not saved", "", "info");
      }
    });
  } else {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Please select at least one record!",
      footer: '<a href="#">Why do I have this issue?</a>'
    });
  }
};

    
    return (
      <>
      <section className='p-5 h-screen bg-gray-100'>
    <div className='border-y-2 border-gray-400  font-bold p-4 text-[20px]'>
     <p>Home
/
FAQ
/
View</p>
   </div>
  <div className={`my-[20px] bg-gray-200 border border-gray-500 rounded-[5px] p-[20px] flex items-center gap-[15px] ${search ? ' ' : 'hidden'} `}>
                  <input onChange={(e) => setTitleSearch(e.target.value)} type='text' className='p-[8px] text-[14px] text-gray-[300px] rounded-[5px] border border-gray-500 w-[250px]' placeholder='search here' />
                  <button onClick={()=>fetchfaqData()} className='bg-blue-600 rounded-[5px] p-[8px] cursor-pointer hover:bg-black border hover:border-red-500 duration-300'><FaSearchengin className='text-white ' /></button>
              </div>
   
   <div  className='rounded-md my-5 border border-gray-500 overflow-hidden'>
   <div className="flex justify-between items-center border-b bg-gray-100 p-4">
             <h2 className="font-bold text-[25px]">View FAQ
/</h2>
             <div className="flex gap-2 items-center">
                <button onClick={() => setSearch(!search)} className="bg-blue-600 text-white px-1 py-1 rounded flex items-center gap-1">
                            { 
                             search ?
                             <MdFilterAlt className='text-3xl'/>
                             :
                             <MdFilterAltOff className='text-3xl'/>
                             }
                           </button>
               <button onClick={statusUpdate}  className="bg-green-600 text-white px-4 py-2 rounded-lg ">Change Status</button>
               <button
               onClick={multiDelete} className="bg-red-600 text-white px-4 py-2 rounded-lg ">Delete</button>
                <select onChange={(e)=>setLimit(e.target.value)} className="border-none bg-green-600 text-white px-3  py-2 rounded-lg ">
              <option>Page Limit</option>
               <option value={5}> 5</option>
                <option value={10}>10</option>
             </select>
             </div>
           </div>
           <table className="w-full border-collapse ">
             <thead className='bg-gray-100'>
               <tr className='text-left '>
               <th className="p-3 w-[5%]">

                   <div className="flex items-center gap-2">
     <input 
           onChange={selectAll} checked={selectAllChecked}
           type="checkbox" name="selectAll" />
           <span className="text-[13px] mb-1">S.NO</span>

                   </div>
      
         </th>
         <th className="p-3 w-[25%] text-[13px]"> QUESTION</th>
        
         
         <th className="p-3 w-[40%]  text-[13px]">	ANSWER</th>
        
         <th className="p-3 w-[10%]  text-[13px] "> ORDER</th>
         <th className="p-3   w-[10%] text-[13px]"> STATUS</th>
         <th className="p-3  w-[10%]  text-[13px]"> ACTION</th>
               </tr>
             </thead>
             <tbody>


                {

            faqData.length>=1 ? 
              faqData.map((item, index) => (    
              <tr key={index}>
                <td className="p-3 py-10 w-[5%]">
                  <div className="flex items-center gap-2">
  <input
                   onChange={getCheckedValue}
                   checked ={ids.includes(item._id)}
                   type="checkbox" name="userName"  value={item._id} />
 <span className=" mb-[3px] text-[13px]">{(currentPage-1)*limit + index + 1}</span>
                  </div>
                
                </td>
                <td className="p-3 py-10 text-[14px]">{item.question}</td>
                <td className="p-3 py-10 text-[14px]">{item.answer}</td>
                <td className="p-3 py-10 text-[14px]">{item.orderStatus}</td>
              {
                  item.statusName ?
                       <td className="p-3 py-10 text-[14px]"><button className="bg-green-600 text-white px-5 py-2 rounded-lg font-bold">Active</button>
               </td>

                  :
                  <td className="p-3 py-10 text-[14px]">
                    <td className="p-3 py-10 text-[14px]"><button className="bg-red-600 text-white px-5 py-2 rounded-lg font-bold">InActive</button>
               </td>
               </td>
                
               

                }
                <td className="p-3 py-10 text-[14px]">
                  <Link to={`/editfaq/${item._id}`}>
                  <button className="bg-blue-600 text-white p-3 rounded-full"> <BiSolidPencil /> </button></Link>
                </td>
              </tr>
            )) 
            :            
            <tr>
              <td colSpan={6} className='text-center p-5'>No Data Found</td>
              </tr>


          }


         
             </tbody>
           </table>
   
   
   
   <ResponsivePagination
      current={currentPage}
      total={totalPages}
      onPageChange={setCurrentPage}
    />
   
   
   
   <ToastContainer position="top-right" autoClose={2000} />
   
   
   
   
   </div>
   
       
      </section>
   
   
   
   
       
      </>
    )
  }
  




