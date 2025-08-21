import { Routes, Route, Link } from "react-router-dom";
import Overview from "./pages/Overview";
import Projects from "./pages/Projects";
import Profile from "./pages/Profile";
import Header from "./components/Header";
import "./styles.css";

export default function App() {
  return (
    <div className="layout">
    
      <aside className="sidebar">
        <h2>🎯 My Dashboard</h2>
        <nav>
          <Link to="/">📊 Overview</Link>
          <Link to="/projects">📁 Projects</Link>
          <Link to="/profile">⚙️ Profile</Link>
        </nav>
      </aside>

      
      <div className="main-content">
        <Header />
        <div className="page">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}
