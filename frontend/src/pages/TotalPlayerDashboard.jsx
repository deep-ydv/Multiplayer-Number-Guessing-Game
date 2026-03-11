import React, { useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom';
import { io } from 'socket.io-client';
import socket from '../utils/socket';

const TotalPlayerDashboard = () => {

  const [count,setCount]=useState(0);
  const navigate=useNavigate();
  useEffect(() => {
      socket.on("total-players", (totalPlayers) => {
      console.log("Players online:", totalPlayers);
    setCount(totalPlayers);
    // if(totalPlayers>2) navigate("/");

    });
  }, [])
  return (
    <div   className='flex flex-col justify-center items-center '>
      {/* Live Count:{count} */}
      <div className='text-center  border- font-extrabold text-shadow-2xs text-shadow-emerald-50 pt-10 text-red-600 text-[2.5rem] font-mono'>Guess Battle</div>
      <p className='italic text- font-semibold pb-10 text-olive-50'>Two players, Two secret numbers, One winner.</p>
      
    </div>
  )
}

export default TotalPlayerDashboard