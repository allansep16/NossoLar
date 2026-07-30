import { createContext, useContext, useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5002/api/auth';
const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('nosso_lar_token'));

  const login = async (usuario, senha) => {
    const resposta = await axios.post(`${API_URL}/login`, { usuario, senha });
    localStorage.setItem('nosso_lar_token', resposta.data.token);
    setToken(resposta.data.token);
  };

  const logout = () => {
    localStorage.removeItem('nosso_lar_token');
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, logado: !!token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
