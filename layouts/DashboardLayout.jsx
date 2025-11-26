import React from 'react'
import Navbar from './Navbar'

const DashboardLayout = ({children}) => {
  return (
    <div>
      
      <Navbar/>
      <div> {children}</div>
    </div>
  )
}

export default DashboardLayout
