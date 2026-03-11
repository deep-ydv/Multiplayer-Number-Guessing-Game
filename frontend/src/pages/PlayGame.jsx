import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import socket from '../utils/socket';

const PlayGame = () => {

  const [message,setMessage] = useState("");
  const [number,setNumber]=useState("");
  const [waiting,setWaiting]=useState(false);
  const [gameStart,setGameStart]=useState(false);
  const [playerNum,setPlayerNum]=useState("");
  const [oppNum,setOppNum]=useState("");
  const {roomId} = useParams();
  

  const handleSendMsg = () => {
    setMessage("");
    socket.emit("send-message", {
      roomCode: roomId,
      message
    });

  }
  const handleConfirm=()=>{
    socket.emit("player-data", {
      roomCode: roomId,
      value: number
    });
    socket.emit("send-number",roomId);
    setWaiting(true);
  }
  useEffect(()=>{
    socket.on("opponent-data", (data) => {
      console.log("Opponent sent:", data);
      setOppNum(data);
    });
  },[])

  useEffect(()=>{
    socket.on("start-game",()=>{
      
      setWaiting(false);
      setGameStart(true);
    })
    return()=>{
      socket.off("start-game");
    }
  },[])

  useEffect(() => {

    socket.on("receive-message",(msg)=>{
      console.log("received:", msg);
    });

    return () => {
      socket.off("receive-message");
    }

  }, []);
  
  const handleGuessing=()=>{
    if(oppNum>playerNum) {
      console.log("Higher")
    }
    else if(oppNum<playerNum){
      console.log("Lower")
      
    }
    else {
      console.log("Congrats, Correct guess");
    }
  }


  return (
    <div className='border- flex flex-col items-center gap-4 py-10'>

      <h2 className='font-semibold'>Room Code: <span className='bg-black text-white rounded-sm px-3 py-1'>{roomId}</span></h2>

      <input
        type="text"
        value={message}
        onChange={(e)=>setMessage(e.target.value)} className="hidden"
      />

      <button onClick={handleSendMsg} className="hidden">
        Send Message
      </button>
      <div className='flex gap-2 items-center'>
      <label htmlFor="" className='font-semibold '>Choose Your Number-</label>
      <input type="number"  value={number} onChange={(e)=>setNumber(e.target.value)} className="border w-[70px] px-4 py-1 rounded-sm appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"/>
      <button onClick={handleConfirm} className='px-4 py-1 text-white bg-green-500 rounded-sm hover:bg-green-600 cursor-pointer'>Confirm</button>
      </div>
      {waiting && <p>Wait for other player</p>}
      {gameStart && 
      <>      
      <p>GameStarted</p>
      <input type="number" onChange={(e)=>setPlayerNum(e.target.value)}/>
      <button onClick={handleGuessing}>Guess</button>
      </>

      }

    </div>
  )
}

export default PlayGame