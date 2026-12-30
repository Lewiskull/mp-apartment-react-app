import "./App.css";
import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import Edit from "./pages/Edit";
import Navbar from "./Components/Navbar"; 

export default function App() {
  return (
    <div>
      <Navbar>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/apartments/:itemID/edit" element={<Edit />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
    </Navbar> 
    
    </div>
  );
}
