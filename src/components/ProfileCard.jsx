import React from 'react'
import { UserContext } from '../context/UserContext'
import { userData } from '../utils/featureData'
import { useContext } from 'react'

const ProfileCard = () => {
    const clearUser=useContext(UserContext)
  return (
    <div className='flex'>
        <div className='h-20 w-20 rounded-full'><img src={userData.image} alt={userData.name} className='h-20 w-20 rounded-full'/></div>
       <div className='flex flex-col justify-between'>  <h3>{userData.name}</h3>
        <button className='bg-red-500 hover:bg-gray-500 ' onClick={()=>clearUser(true)}> Logout</button></div>
      
    </div>
  )
}

export default ProfileCard
