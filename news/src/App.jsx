import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Landing from "./pages/Landing";
import About from "./pages/About";
import Contact from "./pages/Contact";
import AdminLogin from "./pages/AdminLogin";
import UserLogin from "./pages/UserLogin";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";

function App() {
  const [role, setRole] = useState(null);

  return (
    <div className="app-layout">
      <Header role={role} setRole={setRole} />

      <main className="app-content">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          <Route path="/login/admin" element={<AdminLogin setRole={setRole} />} />
          <Route path="/login/user" element={<UserLogin setRole={setRole} />} />

          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/user" element={<UserDashboard />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
