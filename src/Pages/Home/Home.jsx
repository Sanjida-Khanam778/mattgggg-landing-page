import React from 'react'
import Navbar from '../../Components/Navbar/Navbar'
import Banner from '../../Components/Banner/Banner'
import Intro from '../../Components/Intro/Intro'
import Banner2 from '../../Components/Banner/Banner2'
import Class from '../../Components/Class/Class'
import Descriptions from '../../Components/Descriptions/Descriptions'
import Technology from '../../Components/Technology/Technology'

export default function Home() {
  return (
    <div className='font-openSans bg-[#202020]'>
        <Navbar />
        <Banner />
        <Intro />
        <Banner2 />
        <Class />
        <Descriptions />
        <Technology />
    </div>
  )
}
