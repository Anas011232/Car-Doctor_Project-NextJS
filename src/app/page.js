"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const services = [
    { title: "Engine Repair", img: "/assets/services/engine.jpg" },
    { title: "Oil Change", img: "/assets/services/oil.jpg" },
    { title: "Tire Replacement", img: "/assets/services/tire.jpg" },
    { title: "Car Wash", img: "/assets/services/wash.jpg" },
  ];

  const testimonials = [
    {
      name: "John Doe",
      feedback: "Amazing service! My car runs like new.",
    },
    {
      name: "Sarah Smith",
      feedback: "Professional and fast. Highly recommended!",
    },
    {
      name: "Mike Johnson",
      feedback: "Friendly staff and great pricing.",
    },
  ];

  return (
    <div className="space-y-24">

      {/* Hero Section */}
      <section className="relative bg-primary text-white h-[90vh] flex items-center justify-center">
        <div className="text-center px-6">
          <h1 className="text-6xl font-bold mb-6">
            Car Doctor – Your Car, Our Care
          </h1>
          <p className="text-xl mb-8">
            Fast, reliable, and professional car services at your doorstep.
          </p>
          <Link href="/services" className="btn btn-secondary btn-lg">
            Explore Services
          </Link>
        </div>
      </section>

      {/* Services Section */}
      <section className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-primary mb-12">
          Our Services
        </h2>
        <div className="grid md:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="bg-base-100 shadow-lg rounded-2xl overflow-hidden hover:scale-105 transition-transform duration-300"
            >
              <div className="relative h-48 w-full">
                <Image
                  src="/assets/images/products/3.png"
                  alt={service.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-secondary">
                  {service.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2">
          <Image
            src="/assets/images/products/4.png"
            alt="About Car Doctor"
            width={600}
            height={400}
            className="rounded-2xl shadow-lg"
          />
        </div>
        <div className="md:w-1/2 space-y-6">
          <h2 className="text-4xl font-bold text-primary">About Car Doctor</h2>
          <p className="text-gray-600 leading-relaxed">
            At Car Doctor, we provide top-notch car repair and maintenance services. Our experienced mechanics ensure your vehicle runs safely and smoothly.
          </p>
          <Link href="/about" className="btn btn-primary">
            Learn More
          </Link>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-primary mb-12">
          What Our Customers Say
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-base-100 p-6 rounded-2xl shadow-lg hover:shadow-xl transition"
            >
              <p className="text-gray-600 mb-4">"{t.feedback}"</p>
              <h4 className="font-semibold text-secondary">{t.name}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-secondary text-white py-20 text-center">
        <h2 className="text-5xl font-bold mb-6">
          Ready to service your car?
        </h2>
        <p className="text-xl mb-8">
          Book an appointment with Car Doctor today!
        </p>
        <Link href="/contact" className="btn btn-primary btn-lg">
          Book Now
        </Link>
      </section>
    </div>
  );
}