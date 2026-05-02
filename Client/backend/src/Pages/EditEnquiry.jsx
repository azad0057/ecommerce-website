import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

export default function EditContact() {
  const { id } = useParams(); // get id from URL
  const navigate = useNavigate();

  const [formValue, setFormValue] = useState({
    Name: "",
    Email: "",
    Phone: "",
    Subject: "",
    Message: "",
  });

  // Fetch contact details by ID
  useEffect(() => {
    axios
      .get(`http://localhost:8000/web/contact/getviewcontact/${id}`)
      .then((res) => res.data)
      .then((finalRes) => {
        console.log("API response:", finalRes); // 👈 See the structure in console
        if (finalRes.status === 1 && finalRes.ContactData) {
          setFormValue({
            Name: finalRes.ContactData.Name || "",
            Email: finalRes.ContactData.Email || "",
            Phone: finalRes.ContactData.Phone || "",
            Subject: finalRes.ContactData.Subject || "",
            Message: finalRes.ContactData.Message || "",
          });
        } else {
          Swal.fire({
            icon: "error",
            title: "Not Found",
            text: "Contact not found!",
            timer: 2000,
            showConfirmButton: false,
          });
        }
      })
      .catch((error) => {
        console.error("Error fetching contact:", error);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Error fetching contact details!",
          timer: 2000,
          showConfirmButton: false,
        });
      });
  }, [id]);

  // Handle input changes
  const handleChange = (e) => {
    setFormValue({ ...formValue, [e.target.name]: e.target.value });
  };

  // Handle update submit
  const handleSubmit = (e) => {
    e.preventDefault();

    Swal.fire({
      title: "Are you sure?",
      text: "You are about to update this contact.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, update it!",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .put(
            `http://localhost:8000/web/contact/updatecontact/${id}`,
            formValue
          )
          .then((res) => res.data)
          .then((finalRes) => {
            if (finalRes.status === 1) {
              Swal.fire({
                icon: "success",
                title: "Updated!",
                text: "Contact updated successfully.",
                timer: 1500,
                showConfirmButton: false,
              });
              setTimeout(() => navigate("/contactenquiry"), 1500);
            } else {
              Swal.fire({
                icon: "error",
                title: "Failed",
                text: "Failed to update contact.",
                timer: 2000,
                showConfirmButton: false,
              });
            }
          })
          .catch(() =>
            Swal.fire({
              icon: "error",
              title: "Error",
              text: "Error while updating contact.",
              timer: 2000,
              showConfirmButton: false,
            })
          );
      }
    });
  };

  return (
    <section className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-4">Edit Contact Enquiry</h2>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md p-5 rounded-md w-[500px]"
      >
        <div className="mb-3">
          <label className="block font-semibold mb-1">Name</label>
          <input
            type="text"
            name="Name"
            value={formValue.Name}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <div className="mb-3">
          <label className="block font-semibold mb-1">Email</label>
          <input
            type="email"
            name="Email"
            value={formValue.Email}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <div className="mb-3">
          <label className="block font-semibold mb-1">Phone</label>
          <input
            type="tel"
            name="Phone"
            value={formValue.Phone}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <div className="mb-3">
          <label className="block font-semibold mb-1">Subject</label>
          <input
            type="text"
            name="Subject"
            value={formValue.Subject}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <div className="mb-3">
          <label className="block font-semibold mb-1">Message</label>
          <textarea
            name="Message"
            value={formValue.Message}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            rows="4"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Update
        </button>
      </form>
    </section>
  );
}
