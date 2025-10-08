import React, { useEffect, useState } from 'react'
import Timer from './Timer'

const Stopwatch = () => {
    const [time,setTime]=useState(0);
    const [isStart,setIsStart]=useState(false);
    const [isPause,setIsPause]=useState(true);
    const [snapshot,setSnapShot]=useState([])

    useEffect(()=>{
        let interval=null;
        if(isStart&& isPause===false){
           interval= setInterval(() => {
            setTime((prev)=>prev+10)
        }, 10);
        }else{
            clearInterval(interval)
            
        }
         return () => clearInterval(interval);
        
    },[isStart,isPause])
    const handleStart=()=>{
            setIsStart(true)
            setIsPause(false)
    }
    const handlePause=()=>{
        setIsPause(!isPause)
    }
    const handleReset=()=>{
        setIsStart(false);
        setIsPause(true)
        setTime(0);
        setSnapShot([]);
    }
    const handleSnapShot=()=>{
        if(isStart){
            setSnapShot([...snapshot,time])
        }
    }
    const formateTime=(lap)=>{
        const minut=Math.floor(lap/60000);
        const second=Math.floor((lap%60000)/1000);
        const milisecond=Math.floor((lap%1000)/10)

        return `${minut} : ${second} : ${milisecond}`
    }
  return (
    <div>
        <h1>StopWatch</h1>
        <Timer time={time}/>
        <div className='btn'>
            <button onClick={handleStart} className='start'>Start</button>
            <button onClick={handlePause} className='Pause'>Pause</button>
            <button onClick={handleReset} className='reset'>Reset</button>
            <button onClick={handleSnapShot} className='snap'>SnapShot</button>
        </div>
        <div>
            <h1>SnapShot of timer</h1>
            {snapshot.map((lap,index)=>(
                <div className='snapshot'>
                <span >{index+1}</span>
                <span>{formateTime(lap)}</span>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Stopwatch
