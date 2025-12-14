import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Problem from './components/Problem/Problem';
import Solution from './components/Solution/Solution';
import MapDemo from './components/MapDemo/MapDemo';
import Impact from './components/Impact/Impact';
import Contact from './components/Contact/Contact';
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Problem />
      <Solution />
      <MapDemo />
      <Impact />
      <Contact />
    </div>
  );
}

export default App;
