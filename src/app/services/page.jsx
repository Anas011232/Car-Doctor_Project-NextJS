import React from 'react'
import AllServices from '../Components/AllServices'
import dbConnect from '@/lib/dbConnect';

export default async function page() {
    const collection = await dbConnect("Service");
    const data = await collection.find({}).toArray();
    return (
        <div>
            <div>
                <div className='space-y-2.5 mb-6 mt-10'>
                    <h1 className='text-sm text-center font-bold text-red-400'>Service</h1>
                    <h1 className='text-xl text-center font-bold '>Our Service Area</h1>
                    <h1 className='text-sm text-gray-500 text-center'>the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. </h1>
                </div>

            </div>
            <div className='grid grid-cols-12 gap-6'>

                {
                    data.map((services) => {
                        return <AllServices services={services} key={services._id}></AllServices>
                    })
                }
            </div>

        </div>
    )
}
