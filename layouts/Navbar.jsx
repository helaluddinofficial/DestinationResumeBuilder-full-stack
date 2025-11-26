import React from 'react'
import { Link } from 'react-router-dom'
import ProfileCard from '../src/components/ProfileCard'

const Navbar = () => {
  return (
    <div className='flex justify-between px-6 py-1 bg-gray-200'>
      <Link to="/dashboard">
      <h2> Resume Builder</h2>
      </Link>
      <div> 
        <ProfileCard/>
      </div>
    </div>
  )
}

export default Navbar
