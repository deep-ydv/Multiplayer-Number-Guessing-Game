import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import {io} from "socket.io-client"
import socket from '../utils/socket';
import TotalPlayerDashboard from './TotalPlayerDashboard';

const FirstScreen = () => {
const [username,setUsername]=useState("");
const [matchHistory,setMatchHistory]=useState([]);
const [historyFlag,setHistoryFlag]=useState(false);

const navigate=useNavigate();
useEffect(()=>{
  setUsername(localStorage.getItem("username"));
    // localStorage.clear();
    const hist = JSON.parse(localStorage.getItem("matchHistory")) || [];
setMatchHistory(hist);
},[historyFlag])
  useEffect(() => {
  

    
    socket.on("connect",()=>{
      console.log("Connected to server",socket.id);
      // socket.emit("hello","hello servers")
    });
    socket.on("disconnect",()=>{
      console.log("Disconnected")
    })
   
    }, [])

    const handleResetHistory=()=>{
      localStorage.clear();
      setHistoryFlag((prev)=>!prev);
    }

    const handleRoomClick=(target)=>{
      if(!username || username.length<4) {
        alert("Username length should be greter than 4");
        return;
      }
      localStorage.setItem("username",username);
      if(target=="create")
      navigate("/createRoom")
      else
      navigate("/joinRoom")
    }
  return (
    <div className='border- flex flex-col gap-4 py-10 w-full justify-center items-center'>
      {/* <TotalPlayerDashboard/> */}
      {/* <label htmlFor="" className='text-white'>Username</label> */}
      <input value={username?username:""} onChange={(e)=>setUsername(e.target.value)} type="text" placeholder='Enter Username'  className='border-2 px-2 py-1  rounded-sm italic text-center border-white w-[70%] max-w-[400px] text-white'/>
      <button onClick={(e)=>handleRoomClick("create")} className='px-4 py-1 w-[70%] text-center text-white bg-red-500 rounded-sm hover:bg-red-600 cursor-pointer max-w-[400px]' >Create Room</button>
      <button onClick={(e)=>handleRoomClick("join")} className='px-4 py-1 w-[70%] text-center text-white bg-green-500 rounded-sm hover:bg-green-600 cursor-pointer max-w-[400px]'>Join Room</button>
      <div className='flex flex-col items-center'>
        <p className='font-semibold text-white text-lg'>History</p>
        <p className='italic text-sm text-white'>Last 10 Matches Data</p>
        {matchHistory && matchHistory.slice(0,10).map((curr,idx)=>{
          return <div className='text-white' key={idx}>
                <p>{idx+1}. {curr}</p>
            </div>
        })}
      </div>

       {matchHistory && matchHistory.length>0 && <button onClick={handleResetHistory} className='text-white bg-red-500 px-4 py-1 text-center rounded-md cursor-pointer'>Reset History</button>}

    </div>
  )
}

export default FirstScreen