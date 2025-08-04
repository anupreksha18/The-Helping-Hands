import React from 'react'
import img4 from '../assets/img4.jpeg'
import img5 from '../assets/img5.jpeg'
export default function About() {
  return (
    <div>
      <h1 className='text-center  mt-11'>
        <span className='text-3xl font-bold inline-block  border-b-2  border-b-green-900 tracking-wide'>Empowering communities, changing lives, and building a better tomorrow.</span>
      </h1>
      <img className='w-[90%] max-w-[1500px] h-[500px] mx-auto mt-10 flex justify-center' src={img4} alt="" />
      <section className='flex w-[90%] mx-auto mt-11'>
        <div className='w-[70%]'>
          <h1 className='font-bold text-3xl'>About <span className='text-green-900'>The Helping Hands</span></h1>
          <p className='text-[20px] mt-7 text-start leading-relaxed '>Helping Hands is a non-profit organization committed to uplifting the lives of underprivileged individuals through grassroots efforts in education, healthcare, and community support.  Founded in 2020, our mission is simple — to make help accessible and ensure that no one is left behind. Whether it’s distributing food to the hungry, supporting children’s education, or providing emergency aid, we work with purpose and heart.</p>
        </div>
        <div className='w-[30%]'>
          <img className='fade-in-down mx-auto w-[400px] rounded-3xl' src={img5} alt="" />
        </div>

      </section>
    </div>
  )
}
