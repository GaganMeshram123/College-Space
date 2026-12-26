
import { Navigate, Route, Routes } from "react-router-dom";

import Layout from "./components/Layout";

import Landing from "./pages/Landing";
import About from "./pages/About";
import HowItWorks from "./pages/HowItWorks";

import Dashboard from "./pages/Dashboard";
import Explore from "./pages/Explore";
import Upload from "./pages/Upload";

import { Bookmarks, MyUploads } from "./pages/ResourceLists";
import { Login, Register } from "./pages/Auth";
import { Profile, Settings } from "./pages/OtherPages";

import { useAuth } from "./context/AuthContext";

function Protected({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center text-sm text-slate-500">
        Loading CollegeSpace...
      </div>
    );
  }

  return user ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <Routes>

      {/* Public Pages */}
      <Route path="/" element={<Landing />} />
      <Route path="/about" element={<About />} />
      <Route path="/how-it-works" element={<HowItWorks />} />

      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Pages */}
      <Route
        element={
          <Protected>
            <Layout />
          </Protected>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/bookmarks" element={<Bookmarks />} />
        <Route path="/my-uploads" element={<MyUploads />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
      </Route>

      {/* Invalid Routes */}
      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  );
}

export default App;
