import React from 'react'
import HouseList from './HouseList'
import Banner from './Banner'
import About from '../about'

const Home = () => {
  return (
    <div className="min-h-[1800px]">
      <Banner />
      <HouseList />
      <About />
    </div>
  )
}

export default Home
