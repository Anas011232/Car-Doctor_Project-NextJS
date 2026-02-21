import React from 'react'
import Image from "next/image";
import Link from 'next/link';
import AllServices from './AllServices';
import dbConnect from '@/lib/dbConnect';
export default async function Navbar() {
    const links = <>
        <li> <Link href={"/"}>Home</Link> </li>
        <li> <Link href={"/about"}>About</Link> </li>
        <li> <Link href={"/services"}>Services</Link> </li>
        <li> <Link href={"/blog"}>Blog</Link> </li>
        <li> <Link href={"/contact"}>Contact</Link> </li>

    </>

    // const res = await fetch("http://localhost:3000/services.json");
    // const data = await res.json();

    const data=await dbConnect("Service").find({}).toArray();

    return (
        <div className='flex flex-col'>
            <div className="navbar bg-base-100 ">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            {links}
                        </ul>
                    </div>

                    <div className='flex flex-col items-center'>
                        <Link href={"/"}>
                            <Image src="/assets/logo.svg" width={50} height={50} alt='a'></Image>
                        </Link>

                    </div>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 space-x-10">
                        {links}
                    </ul>
                </div>
                <div className="navbar-end">
                    <button className="btn btn-outline btn-secondary">Appointment</button>
                </div>


            </div>
            <div>
                 <div className='space-y-2.5 mb-6 mt-10'>
                    <h1 className='text-sm text-center font-bold text-red-400'>Service</h1>
                    <h1 className='text-xl text-center font-bold '>Our Service Area</h1>
                    <h1 className='text-sm text-gray-500 text-center'>the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. </h1>
                </div>
                <div className='grid grid-cols-12 gap-6'>

                    {
                        data.map((services) => {
                            return <AllServices services={services} key={services._id}></AllServices>
                        })
                    }
                </div>

            </div>
        </div>
    )
}
