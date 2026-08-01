import React from 'react'
import {useSelector} from 'react-redux'
import { Navigate } from 'react-router-dom'

function Protected({children}) {

    let token=useSelector((state)=>state.token.value)
    

  return (token) ? children :  <Navigate to="/connect" />
}

export default Protected