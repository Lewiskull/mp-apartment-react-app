import "./App.css";
import { Routes, Route } from "react-router";
import NotFound from "./pages/NotFound"; 
import Edit from "./pages/Edit";

export default function App() {
  return (
    <Routes>
      <Route path="/apartments/:itemID/edit" element={<Edit />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
 
