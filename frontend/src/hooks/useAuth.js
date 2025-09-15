import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const { token } = useContext(AuthContext);

  useEffect(() => {
    if (token) {
      // Decode token to get user info (simplified)
      const payload = JSON.parse(atob(token.split('.')[1]));
      setUser(payload.user);
    }
    setLoading(false);
  }, [token]);

  return { user, loading };
};

export default useAuth;
