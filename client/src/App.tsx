import { Routes, Route, Link, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Auth from './pages/Auth';
import Saved from './pages/Saved';

function Nav() {
  const token = localStorage.getItem('token');
  return (
    <nav className="p-4 bg-white shadow flex gap-4">
      <Link to="/" className="font-semibold">Metro Journey Tracker</Link>
      <Link to="/">Plan</Link>
      {token && <Link to="/saved">Saved</Link>}
      <div className="ml-auto"/>
      {token ? (
        <button onClick={() => { localStorage.removeItem('token'); location.href = '/'; }} className="text-sm text-red-600">Logout</button>
      ) : (
        <Link to="/auth" className="text-sm">Login</Link>
      )}
    </nav>
  );
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <div className="p-4 max-w-3xl w-full mx-auto">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/saved" element={<Saved />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </div>
  );
}
