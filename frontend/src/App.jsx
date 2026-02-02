import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Navbar from './components/Navbar';

import Home from "./pages/Home";


import CertificationForm from './components/CertificationForm'

function App() {
  return (
   <BrowserRouter>
    <Navbar />
    <main style = {{ padding: "2rem"}}>
      <Routes>
        <Route path="/" element={<Home />}/>
      </Routes>
    </main>
   
   </BrowserRouter>
  )
}

export default App