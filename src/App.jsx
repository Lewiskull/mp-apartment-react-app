import "./App.css";
import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import About from "./pages/About";
import NotFound from "./pages/NotFound"; 
import Edit from "./pages/Edit";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/apartments/:itemID/edit" element={<Edit />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
 
