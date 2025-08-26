import React from 'react'
import Login from '../Login/Login'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

const Configuration = () => {
  return (
    <div>
<BrowserRouter>
<Routes>
    <Route path="/" element={<Login/>}></Route>
</Routes>
</BrowserRouter>
    </div>
  )
}

export default Configuration
