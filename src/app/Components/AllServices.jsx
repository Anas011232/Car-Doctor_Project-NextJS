import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { FaArrowRight } from "react-icons/fa";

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
                    <div className="card-actions justify-end">
                        <Link href={`/services/${services._id}`}>
                        <FaArrowRight />
                        </Link>
                    </div>
                </div>
            </div>

        </div>
    )
}

