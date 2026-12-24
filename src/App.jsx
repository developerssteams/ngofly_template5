import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import { useDonor } from "./lib/auth";
import Home from "./pages/Home";
import About from "./pages/About";
import Campaigns from "./pages/Campaigns";
import Gallery from "./pages/Gallery";
import Documents from "./pages/Documents";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Membership from "./pages/Membership";

export default function App() {
  const donor = useDonor();
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="campaigns" element={<Campaigns />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="documents" element={<Documents />} />
        <Route path="contact" element={<Contact />} />
        <Route path="membership" element={<Membership />} />
        <Route path="login" element={donor ? <Navigate to="/dashboard" replace /> : <Login />} />
        <Route path="dashboard" element={donor ? <Dashboard /> : <Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
