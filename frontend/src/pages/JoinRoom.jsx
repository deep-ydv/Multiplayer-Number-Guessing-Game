import React, { useState } from 'react'
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import socket from '../utils/socket';

const JoinRoom = () => {
  const [joinCode,setJoinCode]=useState("");
  const navigate=useNavigate();
  const handleJoinRoom=()=>{
    
    socket.emit("join-room",joinCode);
    socket.on("player-count",(count)=>{
      console.log("working")

      if(count>=2){
        setJoinCode("");
        console.log("Room Full");
      }
      else{
        navigate(`/play-game/player2/${joinCode}`) 
      }
    })
    
  }
  useEffect(()=>{
   
  },[])
  return (
    <div className='border- w-full flex flex-col items-center gap-4 py-10 text-white'>
      {/* <label htmlFor="roomcode">Enter Room Code</label> */}
      <input type="text" value={joinCode} placeholder="Enter Room Code" onChange={(e)=>setJoinCode((e.target.value).toUpperCase())} className="border w-[40%] max-w-[300px] rounded-sm px-2 text-center py-1 "/>
      <button onClick={handleJoinRoom} className='px-4 py-1 w-[40%] max-w-[300px] cursor-pointer text-white bg-green-500 rounded-sm hover:bg-green-600' >Join Room</button>
      <div className='w-full flex justify-center'> <img  className='w-[90%] max-w-[500px] rounded-md' src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExdDhtamd5ZjJlb2dhcWVic2N6NzBoeTMzYWhwYTQxdTN0bTBrdTFoNCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/YxfHVKacUyjBtWS2SH/giphy.gif" alt="hello" />
      </div>
    </div>
  )
}

export default JoinRoom