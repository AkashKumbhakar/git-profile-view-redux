import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Homepage from '../Homepage'
import Dashboard from '../Dashboard'
const Routing = () => {
  return (
    <Router>
        <Routes>
            <Route path='/' element={<Homepage></Homepage>}></Route>
            <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
    </Router>
  )
}

export default Routing