import React, { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import socket from '../utils/socket';

const Player2 = () => {
  
  const[number,setNumber]=useState("");
  const [oppNum,setOppNum]=useState("");
  const [isConfirm,setIsConfirm]=useState(false);
  const[waiting,setWaiting]=useState(false);
  const [gameStart,setGameStart]=useState(false);
  const [isYourTurn,setIsYourTurn]=useState(true);
  const [allGuess,setAllGuess]=useState([]);
  const [playNum,setPlayNum]=useState("");
  const [winnerName,setWinnerName]=useState("");
  const [isGameOver,setIsGameOver]=useState(false);
  const [isWin,setIsWin]=useState(false);
  const [oppName,setOppName]=useState("error");


  const navigate=useNavigate();
  
  const {roomId}=useParams();
  const handleConfirm=()=>{
    if(number<1 || number>100){
      alert("Number should be between 1 to 100")
      return;
    }
      setIsConfirm(true);
      socket.emit("player-data", {
        roomCode: roomId,
        value: number,
        name:localStorage.getItem("username") || "nousername"
      });
      socket.emit("send-number",roomId);
      setWaiting(true);
  }
  const oppNameRef = useRef("");

  useEffect(() => {
    oppNameRef.current = oppName;
  }, [oppName]);
  useEffect(()=>{
    socket.on("opponent-data", ({value,name}) => {
      console.log("Opponent sent:", value,name);
      setOppNum(value);
      setOppName(name);
    });
  },[])

  function getCurrentDateTime() {
    const now = new Date();
  
    const day = String(now.getDate()).padStart(2, "0");
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const year = now.getFullYear();
  
    const date = `${day}/${month}/${year}`;
  
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, "0");
  
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12; // convert 0 to 12
  
    const time = `${hours}:${minutes} ${ampm}`;
  
    return { date, time };
  }
  
  
  

  useEffect(()=>{
    socket.on("recieve-winner",({winner,opponent})=>{
      const opponentName=oppNameRef.current;
      console.log("winner is ",winner);
      let msg="";
      console.log("oppName",opponentName);
      if(winner=="player2"){
        setWinnerName("You");

        msg=`Wins against ${opponentName}`
      }
      else{
        setWinnerName(opponent);
        msg=`Defeated by ${oppName}`
      }
     

     
  const { date, time } = getCurrentDateTime();

  let newHistory = [];

  msg += ` on ${date} at ${time}`;
  
  newHistory.push(msg);
  
  const prevHistory = JSON.parse(localStorage.getItem("matchHistory"));
  
  if (prevHistory) {
    newHistory = [...newHistory, ...prevHistory];
  }
  
  localStorage.setItem("matchHistory", JSON.stringify(newHistory));
  
  setIsGameOver(true);
    })
  },[])

  useEffect(()=>{
    socket.on("start-game",()=>{
       console.log("inside start game")
      setWaiting(false);
      setGameStart(true);
    })
    
  },[])

  useEffect(() => {

    socket.on("receive-message",(msg)=>{
      console.log("received:", msg);
    });

    return () => {
      socket.off("receive-message");
    }

  }, []);
  useEffect(()=>{
    socket.on("turn-change-reciever",()=>{
      setIsYourTurn((prev)=>!prev);
    })
  },[])
  
  const handleGuessing=()=>{
    if(!isYourTurn) {
      alert("Wait for your turn");
      return;
    }
    if(oppNum>playNum) {
      console.log("Higher")
      setAllGuess((prev)=>[`Higher than ${playNum}`,...prev])
    }
    else if(oppNum<playNum){
      console.log("Lower")
      setAllGuess((prev)=>[`Lower than ${playNum}`,...prev])
 
    }
    else {
      setIsWin(true);
      console.log("Congrats, Correct guess");
      socket.emit("send-winner", {winner:"player2",opponent:localStorage.getItem("username") || "error",roomCode:roomId});
    }
    socket.emit("turn-change-sender",roomId);
    setIsYourTurn(prev=>!prev);
  }
  return isGameOver?<div className='text-white flex flex-col items-center'>
  <p className={`text-3xl py-4 ${winnerName===oppName?"text-red-500":"text-green-600"} font-bold font-mono`}>{winnerName} win's the game !!!</p>
  <p className='italic pb-4'>Opponent Number- <span className=' font-bold underline'>{oppNum}</span></p>
  <button onClick={()=>navigate("/")} className="px-2 py-1 bg-green-600 rounded-md mb-8">New Game</button>
  {winnerName!==oppName?
  <div className='w-full flex justify-center'> <img  className='w-[90%] max-w-[500px] rounded-md' src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExYm9kZzVscGdianBvdXl0NG9lbnQ0dzNxbWpja3lsNnRlem9hb3poNyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/LlU6mL3xZdqtEmfRYk/giphy.gif" alt="hello" />
  </div>:
  <div className='w-full flex justify-center'> <img  className='w-[90%] max-w-[500px] rounded-md' src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExaHMwZGE5NGtsbG1yeWhwY2NlejlrY3ZveGQ4OGZ6bDd4eGozYjhlOSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/YTorcJdHrXP7j1oQoD/giphy.gif" alt="hello" />
  </div>
      }
</div>: (
    <div className='text-white'>
      {!isConfirm && <div className='flex flex-col gap-2 items-center w-full'>
      {/* <label htmlFor="" className='font-semibold '>Choose Your Number-</label> */}
      <p className='italic '>Choose a number between 1 to 100</p>
      <input type="number" placeholder='Choose Your Number'  value={number} onChange={(e)=>setNumber(e.target.value)} className="w-[40%] max-w-[300px] border  px-4 py-1 text-center rounded-sm appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"/>
      <button onClick={handleConfirm} className='w-[40%] max-w-[300px] px-4 py-1 text-white bg-green-500 rounded-sm hover:bg-green-600 cursor-pointer'>Confirm</button>
      <div className='w-full flex justify-center'> <img  className='w-[90%] max-w-[500px] rounded-md' src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExdDhtamd5ZjJlb2dhcWVic2N6NzBoeTMzYWhwYTQxdTN0bTBrdTFoNCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/YxfHVKacUyjBtWS2SH/giphy.gif" alt="hello" />
      </div>
      </div>}
      {waiting && <div className='flex flex-col items-center'>
        <p className=''> Your number is - <span className='font-bold underline'>{number}</span> </p>
        <p className='italic text-sm mb-4'>Wait!! Opponent is still selecting a number for you</p>
        <div className='w-full flex justify-center'> <img  className='w-[90%] max-w-[500px] rounded-md' src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExcjY0OWQwaDdrYWZlNmU2eXhqZDR4c2RraGFidXk5enB6b3liY2dnbSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/tXL4FHPSnVJ0A/giphy.gif" alt="hello" />
      </div>
        </div>}
        {gameStart && <div className='flex flex-col gap-2 items-center w-full'>
   
        <p> Your Number is - <span className='font-bold underline'>{number}</span> </p>
        {/* <p>OppName-{oppName}</p> */}

          <p className={`${isYourTurn?"bg-green-600":"bg-red-600"} px-4 py-1 rounded-2xl text-center`}>{isYourTurn?"Your Turn":"Wait! its Opponent Turn"}</p>
          <input type="number" onChange={(e)=>setPlayNum(e.target.value)} placeholder='Guess Opponent Number' className='border-1 px-2 rounded-sm text-center py-1 w-[40%] max-w-[300px]'/>
          <button onClick={handleGuessing} className="w-[40%] max-w-[300px] px-4 py-1 text-white bg-green-500 rounded-sm hover:bg-green-600 cursor-pointer [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none">Guess</button>
          {allGuess.slice(0,10).map((curr,idx)=>{
            return <div key={idx}>            
            <p className='italic'> {curr} </p>
            </div>
          })}
          </div>
          
        }
    </div>
  )
}

export default Player2