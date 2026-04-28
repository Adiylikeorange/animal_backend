import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import AnimalDetailPage from './pages/AnimalDetailPage';
import FavoritesPage from './pages/FavoritesPage';
import ComparePage from './pages/ComparePage';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import { useAuth } from './context/AuthContext';

// Protected Route Wrapper
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) return <div>Loading...</div>;
  if (!isAuthenticated) return <Navigate to="/admin/login" replace />;
  
  return children;
};

function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans transition-colors duration-300">
      <Navbar />
      
      <main className="flex-grow pt-20"> {/* pt-20 to account for fixed Navbar */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/category/:categoryName" element={<CategoryPage />} />
          <Route path="/animal/:id" element={<AnimalDetailPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/compare" element={<ComparePage />} />
          
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route 
            path="/admin/dashboard" 
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="bg-white dark:bg-dark-900 border-t border-dark-200 dark:border-dark-800 py-8 text-center text-dark-500 dark:text-dark-400 mt-12">
        <div className="max-w-7xl mx-auto px-4">
          <p className="flex items-center justify-center gap-2">
            Created with <span className="text-red-500">❤️</span> for wildlife lovers
          </p>
          <p className="text-sm mt-2">© {new Date().getFullYear()} Animal Dex. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
