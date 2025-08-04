import React from 'react'
import img1 from '../assets/img1.png'
import img2 from '../assets/img2.png'
import img3 from '../assets/img3.png'
import '../App.css'
export default function Home() {
    return (
        <>
            <div className='flex flex-col items-center mt-10  leading-relaxed tracking-wide]'>
                <h1 className='text-3xl font-bold mb-4'>The <span className='text-4xl font-bold border-b-4 text-green-900'>Helping</span> Hands</h1>
                <p className='text-[30px] font-semibold'>All children deserve to  survive and prosper </p>
                <p className='text-[20px] mb-6 text-center'>We're a non profit organization dedicated to making the world a better place.Join Us in our mission to help communities in need.</p>
                <div className='flex flex-row gap-8 text-[15px] text-white'>
                    <button className='bg-green-900 p-2 rounded-2xl hover:bg-green-800 transition'>Join as Volunteer</button>
                    <button className='border border-green-900 p-2 rounded-2xl text-green-900  hover:bg-green-100'>Learn More</button>
                </div>
            </div>

            <section>

                <h1 className=" fade-in-down text-[30px] font-semibold mt-16 mb-8 text-center">
                    <span className="inline-block border-b-4 border-green-900 pb-1">
                        Making a Difference
                    </span>
                </h1>

                <div className='grid md:grid-cols-3 gap-x-4'>
                    <img className=' rounded-3xl' src={img1} alt="" />
                    <img className='rounded-3xl' src={img2} alt="" />
                    <img className='rounded-3xl' src={img3} alt="" />
                </div>
            </section>
        </>
    )
}
