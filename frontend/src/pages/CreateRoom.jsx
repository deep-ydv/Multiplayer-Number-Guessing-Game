
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import socket from '../utils/socket';
import TotalPlayerDashboard from './TotalPlayerDashboard';
// import { FaCopy } from "react-icons/fa";
import { TbClipboardCopy } from "react-icons/tb";



const CreateRoom = () => {
  const [roomCode,setRoomCode]=useState("");
  const [isCopy,setIsCopy]=useState(false);
  const navigate=useNavigate();

  useEffect(() => {
    const random="ABCDEFGHIZKLMNOPQRSTUVWXYZ0123456789";
    let count=4;
    let randomcode="";
    while(count>0){
      const idx=Math.floor(Math.random()*36);
      randomcode+=random[idx];
      count--
    }
    setRoomCode(randomcode);
    socket.emit("create-room",randomcode);
  }, [])

  useEffect(()=>{
    socket.on("opponent-join",(roomCode)=>{
      navigate(`/play-game/player1/${roomCode}`);
    })
  },[]);

  const handleCopy=()=>{
    navigator.clipboard.writeText(roomCode)
    .then(() => {
      console.log("Copied to clipboard:", roomCode);
      setIsCopy(true);

      setTimeout(() => {
        setIsCopy(false);
      }, 400);
      // setIsCopy(false);
    })
    .catch((err) => {
      console.error("Failed to copy:", err);
    });
  }
  const handleClick=()=>{
    navigator.clipboard.writeText(roomCode)

  }
  
  return roomCode &&  (
    <div className='border- flex flex-col items-center w-full py-10 pl-4 text-white'>
      {/* <TotalPlayerDashboard/> */}
      <div className='font-semibold flex items-center justify-center gap-2 pl-10 text-2xl'>Room Code - <p className='bg-red-600 text-white rounded-sm px-4 py-1 w-[110px] flex justify-center' onClick={handleClick}>{roomCode} </p><TbClipboardCopy className='text-xl cursor-pointer' onClick={handleCopy}/><p className={`italic text-xs w-[50px] border-`}>{isCopy?"copied":""}</p> </div>
      
      <p className='italic text-sm pr-4 py-4'>wait for other player to join the room...</p>
      <div className='w-full flex justify-center'> <img  className='w-[90%] max-w-[500px]' src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExcjY0OWQwaDdrYWZlNmU2eXhqZDR4c2RraGFidXk5enB6b3liY2dnbSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/tXL4FHPSnVJ0A/giphy.gif" alt="hello" />
      </div>

     
    </div>
  )
}

export default CreateRoom