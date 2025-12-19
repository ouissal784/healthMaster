import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';

const AuthContext = createContext({
  user: null,
  token: null,
  isAdmin: false,
  login: async () => {},
  register: async () => {},
  logout: async () => {},
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [isAdmin, setIsAdmin] = useState(localStorage.getItem('isAdmin') === 'true');

  // Update axios token whenever it changes
  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
    localStorage.setItem('isAdmin', isAdmin);
  }, [token, isAdmin]);

  // Fetch user if token exists but user is null (e.g., on refresh)
  useEffect(() => {
    if (token && !user) {
        api.get('/user')
          .then(({ data }) => {
              setUser(data);
              setIsAdmin(data.role === 'admin');
          })
          .catch(() => {
            setToken(null);
            setUser(null);
            setIsAdmin(false);
          });
    }
  }, [token, user]);

  const login = async ({ email, password }) => {
    const response = await api.post('/login', { email, password });
    const { access_token, user } = response.data;
    setToken(access_token);
    setUser(user);
    setIsAdmin(user.role === 'admin');
    return response;
  };

  const register = async ({ name, email, password, password_confirmation }) => {
    const response = await api.post('/register', { 
        name, 
        email, 
        password, 
        password_confirmation 
    });
    const { access_token } = response.data;
    setToken(access_token);
    
    // Fetch user details immediately after register to get ID/Role etc.
    // Or if I update register to return user, I can skip this.
    // Currently register returns token only in AuthController.
    // I should probably update register in AuthController too? 
    // Nah, fetching /user is fine.
    const userResponse = await api.get('/user', {
        headers: { Authorization: `Bearer ${access_token}` }
    });
    setUser(userResponse.data);
    setIsAdmin(userResponse.data.role === 'admin');
    return response;
  };

  const logout = async () => {
    try {
      await api.post('/logout');
    } catch (error) {
      console.error("Logout failed", error);
    } finally {
      setUser(null);
      setToken(null);
      setIsAdmin(false);
      localStorage.removeItem('isAdmin');
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, isAdmin, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
