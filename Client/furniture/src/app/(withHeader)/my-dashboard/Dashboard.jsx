
import React from "react";
import LoginDashboard from '../Common/LoginDashboard.jsx'


export default function Dashboard() {
  return (
    <>
    <div className="max-w-[1320] mx-auto grid grid-cols-1 md:grid-cols-[30%_auto] gap-4 mb-5 px-4">

      <LoginDashboard />

      <div className=" bg-white p-6 rounded-lg shadow-sm my-10">
          <h2 className="text-2xl font-bold mb-4">My Dashboard</h2>
          <p className="text-gray-600">
            From your account dashboard, you can easily check & view your{" "}
            <span className="font-semibold">recent orders</span>, manage your{" "}
            <span className="font-semibold">shipping and billing addresses</span> 
            and <span className="font-semibold">edit your password and account details</span>.
          </p>
        </div>
    </div>
    
   
        </>


        



  );
}
