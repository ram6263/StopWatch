import React from 'react'
import './timer.css'

const Timer = ({time}) => {

  return (
    <div className='timer'>
      <span className='digit'>{("0" + Math.floor(time/60000))} :</span>
      <span className='digit'>{("0"+Math.floor((time%60000)/1000))}.</span>
      <span className='digit mili-sec'>{("0"+Math.floor((time%1000)/10))}</span>
    </div>
  )
}

export default Timer
