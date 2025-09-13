import { BrowserRouter, Route, Routes } from "react-router"
import React from "react"
import Page1 from "./Composants/page1"
import Page2 from "./Composants/Page2"
import Page3 from "./Composants/Page3"
import Page4 from "./Composants/Page4"
import Navi from "./Composants/Navi"
function App() {
  
  
  return (
    <>
     
    <BrowserRouter>
    <Navi/> 
    <Routes>
      <Route path= 'HOME' element ={<Page1/> } />
      <Route path= 'PROJETS' element ={<Page2/> } />
      <Route path= 'SKILLS' element ={<Page3/> } />
      <Route path= 'CONTACT' element ={<Page4/> } />
    </Routes>
    </BrowserRouter>

    </>
    
    

  )  
}

export default App
