import Header from './Components/Header';
import Footer from './Components/Footer';
import Home from './Pages/Home';
import React from 'react';
import About from './Pages/About';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <Home />
      <About />
      <Footer />
      
    </div>
  );
}

export default App;
