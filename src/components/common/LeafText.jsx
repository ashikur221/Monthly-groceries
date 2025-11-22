import React from 'react'
import { DoubleLeafIcon } from './CustomIcons'

const LeafText = ({className,text}) => {
  return (
    <div className=' flex gap-2 items-center'>
        <span>
            <DoubleLeafIcon/>
        </span>

        <p className='text-black text-sm font-normal'>{text}</p>

    </div>
  )
}

export default LeafText