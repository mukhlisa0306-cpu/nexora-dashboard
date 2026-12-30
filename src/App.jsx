
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";

import "./App.css";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import { useState, useEffect } from "react";
import Profile from "./pages/Profile";

function App() {
  const [theme, setTheme] = useState(
    localStorage.getItem("nexora-theme") || "dark"
  );

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("nexora-theme", theme);
  }, [theme]);

  return (
    <BrowserRouter>
      <div className={`dashboard ${theme}`}>
        <Sidebar />

        <main className="main-content">
          <Header theme={theme} setTheme={setTheme} />

          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
