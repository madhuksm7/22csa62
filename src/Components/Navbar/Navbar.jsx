import React from 'react'
import './Navbar.css'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <div className='navbar'>
        <div className='navbar-menu'>
            <Link to="/" className='link'>
            <h2>Home</h2></Link>
            <h2>About</h2>
        </div>
        <div className="login">
            <button className='login-button'>Login</button>
        </div>
    </div>
  )
}

export default Navbar