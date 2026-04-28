import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // If already logged in, redirect to dashboard
  if (isAuthenticated) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    try {
      await login(email, password);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      
      <div className="w-full max-w-md bg-white dark:bg-dark-900 rounded-3xl shadow-2xl overflow-hidden glass-dark border border-dark-200 dark:border-dark-800 animate-scale-in">
        
        {/* Header */}
        <div className="bg-gradient-to-br from-primary-600 to-primary-800 p-8 text-center text-white">
          <div className="w-16 h-16 bg-white/20 rounded-2xl backdrop-blur-sm mx-auto flex items-center justify-center text-3xl mb-4 border border-white/30">
             🔐
          </div>
          <h2 className="text-3xl font-bold mb-2">Admin Access</h2>
          <p className="text-primary-100 opacity-90">Login to manage the encyclopedia</p>
        </div>

        {/* Form */}
        <div className="p-8">
          
          {error && (
            <div className="bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 text-red-600 dark:text-red-400 p-4 rounded-xl mb-6 text-sm font-semibold flex items-center gap-2">
              <span>⚠️</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-dark-700 dark:text-dark-300 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                placeholder="admin@animaldex.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-dark-700 dark:text-dark-300 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field"
                placeholder="••••••••"
                required
              />
            </div>

            <button 
              type="submit" 
              className="btn-primary w-full mt-4 flex justify-center items-center gap-2"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Authenticating...
                </>
              ) : (
                'Secure Login'
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-dark-100 dark:border-dark-800 text-center text-sm text-dark-500">
            For demo purposes use:<br/>
            Email: <strong className="text-dark-800 dark:text-white">admin@animaldex.com</strong><br/>
            Pass: <strong className="text-dark-800 dark:text-white">admin123</strong>
          </div>
        </div>

      </div>
    </div>
  );
}

export default AdminLogin;
