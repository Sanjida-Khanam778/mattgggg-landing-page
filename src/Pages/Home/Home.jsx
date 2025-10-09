import React from 'react'
import Navbar from '../../Components/Navbar/Navbar'
import Banner from '../../Components/Banner/Banner'
import Intro from '../../Components/Intro/Intro'

export default function Home() {
  return (
    <div className='font-openSans bg-[#202020]'>
        <Navbar />
        <Banner />
        <Intro />
    </div>
  )
}
