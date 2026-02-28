"use client";
import React from "react";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-16">

      {/* Hero Section */}
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="md:w-1/2">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            About Car Doctor
          </h1>
          <p className="text-gray-600 mb-6">
            Car Doctor is your trusted partner for top-notch car repair and maintenance services.
            Our team of certified mechanics ensures your car runs smoothly, efficiently, and safely.
          </p>
          
        </div>
        <div className="md:w-1/2 relative h-80 md:h-96">
          <Image
            src="/assets/images/products/6.png" // local image path
            alt="Car Doctor"
            fill
            className="object-cover rounded-xl shadow-lg"
          />
        </div>
      </div>

      {/* Features Section */}
      <div>
        <h2 className="text-3xl font-bold text-center text-primary mb-10">
          Why Choose Us
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-base-100 p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Expert Mechanics</h3>
            <p className="text-gray-500">
              Our certified team has years of experience to diagnose and fix your car accurately.
            </p>
          </div>
          <div className="bg-base-100 p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Affordable Prices</h3>
            <p className="text-gray-500">
              We offer competitive pricing without compromising the quality of our services.
            </p>
          </div>
          <div className="bg-base-100 p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Fast Service</h3>
            <p className="text-gray-500">
              Quick turnaround times so you can get back on the road with confidence.
            </p>
          </div>
        </div>
      </div>

      

    </div>
  );
}