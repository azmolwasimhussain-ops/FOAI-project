import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import CustomerWebsite from './pages/CustomerWebsite';
import AdminDashboard from './pages/AdminDashboard';
import AuthPage from './pages/AuthPage';
import { ArrowLeftRight } from 'lucide-react';

function App() {
  return (
    <Router>
      <div className="min-h-screen relative">
        {/* Navigation Switcher for Demo purposes */}
        <div className="fixed top-0 z-50 w-full bg-slate-900 text-white shadow-md text-sm border-b border-slate-700">
          <div className="max-w-7xl mx-auto px-4 h-10 flex items-center justify-between">
            <span className="font-semibold text-slate-300">Agentic Support System Demo</span>
            <div className="flex gap-4">
              <Link to="/" className="hover:text-brand-400 transition-colors flex items-center gap-2">
                <ArrowLeftRight size={14} /> Visitor View
              </Link>
              <span className="text-slate-600">|</span>
              <Link to="/admin" className="hover:text-brand-400 transition-colors">
                Admin View
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-10 h-full">
          <Routes>
            <Route path="/" element={<CustomerWebsite />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/login" element={<AuthPage defaultMode="login" />} />
            <Route path="/signup" element={<AuthPage defaultMode="signup" />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
