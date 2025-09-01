import React from 'react'
const summary = () => {
  return (
    <div className='summary'>
        <h1>URL Summary</h1>
        <div className="summary-details">
            <p><strong>Original URL:</strong> https://example.com/very/long/url</p>
            <p><strong>Shortened URL:</strong> https://short.ly/abc123</p>
            <p><strong>Validity Period:</strong> 30 days</p>
            <p><strong>Shortcode:</strong> abc123</p>
        </div>
        <button className='copy-button'>Copy Shortened URL</button>
    </div>
  )
}

export default summary