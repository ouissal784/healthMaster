import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (password !== passwordConfirmation) {
        setError("Passwords do not match");
        return;
    }

    try {
      await register({ name, email, password, password_confirmation: passwordConfirmation });
      navigate('/dashboard');
    } catch (err) {
        console.error(err);
      if (err.response && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError("Failed to register.");
      }
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-32 left-20 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="max-w-md w-full space-y-8 bg-slate-900/50 backdrop-blur-md p-10 rounded-2xl shadow-2xl border border-white/10 text-white relative z-10">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-white">Create an account</h2>
          <p className="mt-2 text-sm text-gray-200">
            Start your journey with us today
          </p>
        </div>
        
        {error && (
          <div className="p-4 rounded-lg bg-red-500/20 border border-red-500/50 text-sm text-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-200">Full Name</label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="mt-1 block w-full rounded-lg border border-white/10 bg-white/20 px-3 py-2 shadow-sm focus:border-white/50 focus:outline-none focus:ring-1 focus:ring-white/50 sm:text-sm text-white placeholder-gray-300"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-200">Email Address</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mt-1 block w-full rounded-lg border border-white/10 bg-white/20 px-3 py-2 shadow-sm focus:border-white/50 focus:outline-none focus:ring-1 focus:ring-white/50 sm:text-sm text-white placeholder-gray-300"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-200">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="mt-1 block w-full rounded-lg border border-white/10 bg-white/20 px-3 py-2 shadow-sm focus:border-white/50 focus:outline-none focus:ring-1 focus:ring-white/50 sm:text-sm text-white placeholder-gray-300"
                placeholder="••••••••"
              />
            </div>
            <div>
              <label htmlFor="passwordConfirmation" className="block text-sm font-medium text-gray-200">Confirm Password</label>
              <input
                id="passwordConfirmation"
                type="password"
                value={passwordConfirmation}
                onChange={(e) => setPasswordConfirmation(e.target.value)}
                required
                className="mt-1 block w-full rounded-lg border border-white/10 bg-white/20 px-3 py-2 shadow-sm focus:border-white/50 focus:outline-none focus:ring-1 focus:ring-white/50 sm:text-sm text-white placeholder-gray-300"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full flex justify-center rounded-lg bg-white/20 hover:bg-white/30 border border-white/10 px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition-all duration-200 backdrop-blur-sm"
          >
            Sign up
          </button>
        </form>
        
        <p className="mt-4 text-center text-sm text-gray-200">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-white hover:text-gray-100 underline decoration-white/30 underline-offset-4">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
