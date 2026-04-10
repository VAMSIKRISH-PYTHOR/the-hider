import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import Login from './components/Login';
import Signup from './components/Signup';
import Encode from './components/Encode';
import Decode from './components/Decode';

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-transparent">
        <nav className="bg-black bg-opacity-50 p-4">
          <div className="container mx-auto flex justify-between items-center">
            <Link to="/" className="text-white text-2xl font-bold">Steganography Master</Link>
            <div>
              <Link to="/encode" className="text-white hover:text-purple-300 mr-4">Encode</Link>
              <Link to="/decode" className="text-white hover:text-purple-300">Decode</Link>
            </div>
          </div>
        </nav>

        <main className="container mx-auto p-4 bg-transparent">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/encode" element={<Encode />} />
            <Route path="/decode" element={<Decode />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
