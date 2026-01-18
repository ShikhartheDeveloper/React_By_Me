import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './components/Login'
import Profile from './components/Profile'
import { UserContextProvider } from './context/UserContext'

function App() {
  return (
    <UserContextProvider>
      <h1>This is shikhar your coding buddy</h1>
      <Login />
      <Profile />
    </UserContextProvider>
  )
}

export default App
