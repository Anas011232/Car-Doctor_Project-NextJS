
import dbConnect from '@/lib/dbConnect';
import { ObjectId } from 'mongodb';
import React from 'react'
import Image from 'next/image';


export default async function SinglePAge({ params }) {
  const p = await params;

  const collection = await dbConnect("Service");
  const data = await collection.findOne({ _id: new ObjectId(p.id) });

  return (
    <div className="max-w-6xl mx-auto p-6">

      {/* main card */}
      <div className="grid md:grid-cols-2 gap-8 bg-base-100 shadow-xl rounded-2xl p-6">

        {/* image section */}
        <div className="relative w-full h-[320px] rounded-xl overflow-hidden">
          <Image
            src={data.img}
            alt={data.title}
            fill
            className="object-cover"
          />
        </div>

        {/* content section */}
        <div className="flex flex-col gap-4">

          <h1 className="text-3xl font-bold text-primary">
            {data.title}
          </h1>

          <p className="text-gray-500 leading-relaxed">
            {data.description}
          </p>

          <div className="flex items-center justify-between mt-2">
            <p className="text-2xl font-bold text-secondary">
              ${data.price}
            </p>

            <button className="btn btn-primary">
              Book Now
            </button>
          </div>

        </div>
      </div>

      {/* facilities section */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-6">
          Facilities
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {
            data.facility.map((item, index) => (
              <div
                key={index}
                className="border border-base-200 rounded-xl p-5 hover:shadow-md transition"
              >
                <h3 className="font-semibold text-lg mb-2 text-primary">
                  {item.name}
                </h3>
                <p className="text-sm text-gray-500">
                  {item.details}
                </p>
              </div>
            ))
          }
        </div>
      </div>

    </div>
  );
}
