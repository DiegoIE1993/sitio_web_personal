import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer'

import Home from "./pages/Home";
import Profile from './pages/Profile';
import Projects from './pages/Projects';
import Certifications from './pages/Certifications';
import Contact from './pages/Contact'

import "./App.css"


function App() {
  return (
   <BrowserRouter>
      <div className='app-container'>
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/profile" element={<Profile />}/>
            <Route path="/projects" element={<Projects />}/>
            <Route path="/certifications" element={<Certifications />}/>
            <Route path="/contact" element={<Contact />}/>
          </Routes>
        </main>
        <Footer />
      </div>
   </BrowserRouter>
  )
}
export default App