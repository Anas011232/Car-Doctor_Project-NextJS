"use client";
import React from 'react'

export default function page() {

    const handleSubmit=async(e)=>{
        e.preventDefault();

        const formData=new FormData(e.target);
        const body=Object.fromEntries(formData.entries());

       

        const res=await fetch("/api/auth/booking",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(body),
        });

        const data=await res.json();

        if(data.success)
        {
            alert("Booking Successful!");
            e.target.reset();
        }
        else
        {
            alert("Booking Failed!");
        }

    }


  return (
     <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 to-indigo-100 p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-2xl">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">Car Service Booking</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Name</label>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Phone</label>
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
            />
          </div>

          {/* Service */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Select Service</label>
            <select
              name="service"
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
            >
              <option value="">Select a service</option>
              <option value="Car Wash">Car Wash</option>
              <option value="Engine Repair">Engine Repair</option>
              <option value="Oil Change">Oil Change</option>
              <option value="General Checkup">General Checkup</option>
            </select>
          </div>

          {/* Date */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Select Date</label>
            <input
              type="date"
              name="date"
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 transition transform hover:scale-105"
          >
            Book Now
          </button>
        </form>
      </div>
    </div>

  )
}
