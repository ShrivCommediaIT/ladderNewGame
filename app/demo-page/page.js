
"use client"
import DemoLogin from '@/components/demo/DemoLogin'
import React from 'react'
import { useSelector } from 'react-redux'

const DemoPageRouter = () => {

  return (
    <div>
        <DemoLogin ladderId={23} />
    </div>
  )
}


export default DemoPageRouter
