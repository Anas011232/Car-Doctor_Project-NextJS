import Image from 'next/image'
import React from 'react'

export default function AllServices({ services }) {
    return (
        <div className='col-span-4'>
            <div className="card card-side bg-base-100 shadow-sm" >
               
                <figure>
                    <Image src={services.img} width={100} height={200} alt="Service Image" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">{services.title}</h2>
                    <p className='text-red-500'>Price: ${services.price}</p>
                    <div className="card-actions">
                        <button className="btn btn-outline btn-secondary">View Details</button>
                    </div>
                </div>
            </div>

        </div>
    )
}

//yBbTpTWKyBcw9ned
//NextJS
