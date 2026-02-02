import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { ResultProvider } from "./context/ResultContext.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import Nav from "./components/Nav.jsx";
import SessionInfoSection from "./components/SessionInfoSection.jsx";
import Test from "./components/Test.jsx";
import HomePage from "./pages/HomePage.jsx";
import UploadPage from "./pages/UploadPage.jsx";
import ResultsPage from "./pages/ResultsPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import "./App.css";

function AppContent() {
  const location = useLocation();
  const getPageFromPath = (path) => {
    if (path === "/") return "Home";
    if (path === "/upload") return "Upload";
    if (path === "/results" || path.startsWith("/results/")) return "Result";
    if (path === "/profile") return "Profile";
    return "Home";
  };
  const page = getPageFromPath(location.pathname);

  return (
    <div className="font-inter w-screen flex flex-col justify-center h-screen overflow-hidden">
      <div className="relative w-[100vw] h-[100vh] flex flex-row">
        <Nav />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/upload" element={<UploadPage />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="/results/:sessionId" element={<ResultsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>

        <SessionInfoSection page={page} />
        <Test page={page} />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ResultProvider>
        <Router>
          <AppContent />
        </Router>
      </ResultProvider>
    </AuthProvider>
  );
}
