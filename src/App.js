import './App.css';
import Navbar from './Components/Navbar/Navbar';
import Home from './Components/Navbar/Home/Home';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/summary" element={<div className='summary'><h1>URL Summary</h1><div className="summary-details"><p><b>Original URL:</b> https://samplelongurltoshort.com</p><p><b>Shortened </b>URL: https://short.ly/sample</p><p><b>Validity Period:</b> 10 days</p><p><b>Shortcode: </b>sample</p></div><button className='copy-button'>Copy Shortened URL</button></div>} />
          
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;