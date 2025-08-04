import logo from './logo.svg';
import './App.css';
import Navbar from './Components/Navbar.js';
import Home from './Components/Home.js';
import About from './Components/About.js';
import { Routes,Route } from 'react-router-dom';
import Volunteer from './Components/Volunteer.js';

function App() {
  return (
    <>
     <Navbar/>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/joinus' element={<Volunteer/>}/>
     </Routes>
     
    </>
  );
}

export default App;
