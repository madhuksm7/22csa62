import React from 'react'
import './Home.css'
import { Link } from 'react-router-dom'
const Home = () => {
  return (
    <div className='home'>
        <div className="input-page">
            <h1>Shorten your URL</h1>
            <form className='input-form'>
                <input type="text" placeholder='Enter your URL here' className='input-field' /><br/><br/>
                <input type="text" placeholder='Enter validity period (Optional)' className='input-field' /><br/><br/>
                <input type="text" placeholder='Enter preferred shortcode (Optional)' className='input-field' />
            </form>
            <br/><br/>
            <button className='input-button'>
                <Link to="/summary" className='link'>Enter</Link>
            </button>
            <br/><br/>
        </div>
    </div>
  )
}

export default Home