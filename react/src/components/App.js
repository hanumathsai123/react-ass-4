import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Signup from './components/Signup';
import Login from './components/Login';
import Landing1 from './components/Landing1';
import Landing2 from './components/Landing2';

function App() {
  return (
    <Router>
      <nav style={{ padding: '10px', background: '#eee' }}>
        <Link to="/signup" style={{ marginRight: '10px' }}>Signup</Link>
        <Link to="/login" style={{ marginRight: '10px' }}>Login</Link>
        <Link to="/landing1" style={{ marginRight: '10px' }}>Landing 1</Link>
        <Link to="/landing2">Landing 2</Link>
      </nav>

      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/landing1" element={<Landing1 />} />
        <Route path="/landing2" element={<Landing2 />} />
      </Routes>
    </Router>
  );
}

export default App;
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
