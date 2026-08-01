import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Connect from './Connect'
import Home from './Home'
import Protected from './Protected'
import Header from './Header'
import Login from './Login'
import Singup from './Singup'

function App() {
  return (
    <BrowserRouter>
   <Header/>
    <Routes>
      <Route path='/'  element={ <Protected> <Home /></Protected>}/>
      <Route path='/connect'  element={ <Connect/>}/>
      <Route path='/login'  element={ <Login/>}/>
      <Route path='/singup'  element={ <Singup/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App