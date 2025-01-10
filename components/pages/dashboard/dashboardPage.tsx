import React from 'react'
import CameCloser from './CameCloser'
const dashboardPage = () => {
  return (
    <div>
      <div className='w-3/4 '>

      </div>
      <div className='w-max'>

          <CameCloser title={''} deadline={''} startDate={''} members={''} progress={{
          title: '',
          value: '',
          colorVal: '',
          textWeig: ''
        }} status={{
          title: '',
          width: '',
          textColor: '',
          bgColor: '',
          size: ''
        }} butnIno={{
          btnTitle: '',
          btnWidth: '',
          btnBg: '',
          btnTextColor: ''
        }}  />
                
      </div>
    </div>
  )
}

export default dashboardPage