import "./App.css";
import { Routes, Route, Link } from "react-router";
import SideBar from "./components/SideBar";
import AboutPage from "./pages/AboutPage";

function App() {
  return (
    <div className="app-layout">
      <div className="side-bar">
        <SideBar />
      </div>
      <div className="main-content">
        <Routes>
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
