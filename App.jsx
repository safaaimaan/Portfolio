import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import Navbar from "./Components/Navbar";
import Pro from "./Components/Pro";
import About from "./Components/About";
import Projects from "./Components/Projects";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";
import './App.css'

function App() {
   return (
    <>
      <Navbar />
      <Pro />
      <About />
      <Projects />
      <Contact />
      <Footer />
    </>
  );
}

export default App
