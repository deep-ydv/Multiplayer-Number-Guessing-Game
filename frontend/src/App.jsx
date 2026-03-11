import React, { useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import CreateRoom from './pages/CreateRoom'
import FirstScreen from './pages/FirstScreen'
import JoinRoom from './pages/JoinRoom'
import Player1 from './pages/Player1'
import Player2 from './pages/Player2'
import PlayGame from './pages/PlayGame'
import TotalPlayerDashboard from './pages/TotalPlayerDashboard'
const App = () => {
 
  return (
    <div class="app">

    <TotalPlayerDashboard/>
  <Routes>
    <Route path='/' element={<FirstScreen/>}/>
    <Route path='/createRoom' element={<CreateRoom/>}/>
    <Route path='/joinRoom' element={<JoinRoom/>}/>
    <Route path='/play-game/player1/:roomId' element={<Player1/>}/>
    <Route path='/play-game/player2/:roomId' element={<Player2/>}/>

    {/* <Route path='/livecount' element={<TotalPlayerDashboard/>}/> */}
  </Routes>
  </div>
  )
}

export default App