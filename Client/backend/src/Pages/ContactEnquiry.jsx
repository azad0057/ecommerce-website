import React, { useEffect, useState } from 'react';
import { FaFilter } from "react-icons/fa";
import { BiSolidPencil } from "react-icons/bi";
import { FaSearchengin } from "react-icons/fa";
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Link, useParams } from 'react-router';
import ResponsivePagination from 'react-responsive-pagination';
import 'sweetalert2/src/sweetalert2.scss';
import { MdFilterAltOff, MdFilterAlt } from "react-icons/md";
import Swal from 'sweetalert2/dist/sweetalert2.js';

export default function ContactEnquiry() {
  const [search, setSearch] = useState(false);
  const [contactData, setContactData] = useState([]);
  const [ids, setIds] = useState([]);
  const [selectAllChecked, setSelectAllChecked] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [limit, setLimit] = useState(5);

  // Fetch contact data
  const fetchContactData = () => {
    axios
      .get('http://localhost:8000/web/contact/viewcontact', {
        params: { page: currentPage, limit },
      })
      .then((res) => res.data)
      .then((finalres) => {
        setContactData(finalres.ContactData);
        setTotalPages(finalres.totalPage);
      })
      .catch(() => toast.error("Failed to fetch contact data"));
  };

  useEffect(() => {
    fetchContactData();
  }, [currentPage, limit]);

  // Handle checkbox selection
  const getCheckedValue = (e) => {
    if (e.target.checked) {
      if (!ids.includes(e.target.value)) {
        setIds([...ids, e.target.value]);
      }
    } else {
      let filteredIds = ids.filter((item) => item !== e.target.value);
      setIds(filteredIds);
    }
  };

  // Select all contacts
  const selectAll = (e) => {
    if (e.target.checked) {
      let arr = contactData.map((item) => item._id);
      setIds(arr);
    } else {
      setIds([]);
    }
  };

  // Update select-all checkbox status
  useEffect(() => {
    if (ids.length === contactData.length && contactData.length > 0) {
      setSelectAllChecked(true);
    } else {
      setSelectAllChecked(false);
    }
  }, [ids, contactData]);

  // Delete multiple contacts
  const multiDelete = () => {
    if (ids.length >= 1) {
      Swal.fire({
        title: "Are you sure you want to delete selected contacts?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!",
      }).then((result) => {
        if (result.isConfirmed) {
          axios
            .post('http://localhost:8000/web/contact/multideletecontact', { ids })
            .then((res) => res.data)
            .then(() => {
              fetchContactData();
              setIds([]);
              Swal.fire("Deleted!", "Selected contacts have been deleted.", "success");
            })
            .catch(() => toast.error("Something went wrong while deleting"));
        }
      });
    } else {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Please select at least one record!",
      });
    }
  };

  // Update status of selected contacts
  const statusUpdate = () => {
    if (ids.length >= 1) {
      Swal.fire({
        title: "Do you want to update the status?",
        showDenyButton: true,
        showCancelButton: true,
        confirmButtonText: "Update",
        denyButtonText: `Don't update`,
      }).then((result) => {
        if (result.isConfirmed) {
          axios
            .post('http://localhost:8000/web/contact/statusupdate', { ids })
            .then((res) => res.data)
            .then(() => {
              fetchContactData();
              setIds([]);
              Swal.fire("Updated!", "Status has been updated successfully.", "success");
            })
            .catch(() => toast.error("Something went wrong while updating"));
        } else if (result.isDenied) {
          Swal.fire("Changes are not saved", "", "info");
        }
      });
    } else {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Please select at least one record!",
      });
    }
  };

  return (
    <>
      <section className="p-5 h-screen bg-gray-100">
        <div className="border-y-2 border-gray-400 font-bold p-4 text-[20px]">
          <p>Home / Enquiry / View</p>
        </div>

        <div className={`my-[20px] bg-gray-200 border border-gray-500 rounded-[5px] p-[20px] flex items-center gap-[15px] ${search ? ' ' : 'hidden'} `}>
                        <input type=' text' className='p-[8px] text-[14px] text-gray-[300px] rounded-[5px] border border-gray-500 w-[250px]' placeholder='search here' />
                        <div className='bg-blue-600 rounded-[5px] p-[8px] cursor-pointer hover:bg-black border hover:border-red-500 duration-300'><FaSearchengin className='text-white ' /></div>
                    </div>

        <div className="rounded-md my-5 border border-gray-500 overflow-hidden">
          <div className="flex justify-between items-center border-b bg-gray-100 p-4">
            <h2 className="font-bold text-[25px]">Contact Enquiry Management</h2>
            <div className="flex gap-2 items-center">
              <button
                onClick={() => setSearch(!search)}
                className="bg-blue-600 text-white px-1 py-1 rounded flex items-center gap-1"
              >
                {search ? (
                  <MdFilterAlt className="text-3xl" />
                ) : (
                  <MdFilterAltOff className="text-3xl" />
                )}
              </button>

              <button
                onClick={statusUpdate}
                className="bg-green-600 text-white px-4 py-2 rounded-lg"
              >
                Change Status
              </button>
              <button
                onClick={multiDelete}
                className="bg-red-600 text-white px-4 py-2 rounded-lg"
              >
                Delete
              </button>
              <select
                onChange={(e) => setLimit(e.target.value)}
                className="border-none bg-green-600 text-white px-3 py-2 rounded-lg"
              >
                <option>Page Limit</option>
                <option value={5}>5</option>
                <option value={10}>10</option>
              </select>
            </div>
          </div>

          <table className="w-full border-collapse">
            <thead className="bg-gray-100">
              <tr className="text-left">
                <th className="p-3 ">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      name="selectAll"
                      onChange={selectAll}
                      checked={selectAllChecked}
                    />
                    <span className="mb-1 text-[13px]">S.NO</span>
                  </div>
                </th>
                <th className="p-3  text-[13px]">USER NAME</th>
                
                <th className="p-3 text-[13px]">PHONE</th>
                <th className="p-3  text-[13px]">EMAIL</th>
                <th className="p-3  text-[13px]">SUBJECT</th>
                <th className="p-3  text-[13px]">MESSAGE</th>
                <th className="p-3 text-[13px]">STATUS</th>
                <th className="p-3 text-[13px]">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {contactData.length >= 1 ? (
                contactData.map((item, index) => (
                  <tr key={index}>
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <input
                          onChange={getCheckedValue}
                          checked={ids.includes(item._id)}
                          type="checkbox"
                          value={item._id}
                          name="userName"
                        />
                        <span className="mb-[3px] text-[13px]">
                          {(currentPage - 1) * limit + index + 1}
                        </span>
                      </div>
                    </td>
                    <td className="p-3 text-[14px]">{item.Name}</td>
                    <td className="p-3 text-[14px]">{item.Email}</td>
                    <td className="p-3 text-[14px]">{item.Phone}</td>
                    <td className="p-3 text-[14px]">{item.Subject}</td>
                    <td className="p-3 text-[14px]">{item.Message}</td>

                    <td className="p-3 text-[14px]">
                      {item.Status ? (
                        <button className="bg-green-600 text-white px-5 py-2 rounded-lg font-bold">
                          Active
                        </button>
                      ) : (
                        <button className="bg-red-600 text-white px-5 py-2 rounded-lg font-bold">
                          InActive
                        </button>
                      )}
                    </td>


 <td className="p-3 py-10 text-[14px]">
<Link to={`/editcontact/${item._id}`}>
  <button className="bg-blue-600 text-white p-3 rounded-full">
    <BiSolidPencil />
  </button>
</Link>

</td>






                    
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="p-3 text-center">
                    No Data Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          <ResponsivePagination
            current={currentPage}
            total={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </section>

      <ToastContainer position="top-right" autoClose={2000} />
    </>
  );
}
