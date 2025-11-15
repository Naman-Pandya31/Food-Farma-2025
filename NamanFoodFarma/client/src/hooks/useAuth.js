import { useSelector, useDispatch } from 'react-redux';
import { setUser, setToken, logout } from '../redux/slices/authSlice';

export const useAuth = () => {
  const dispatch = useDispatch();
  const { user, token, loading, error } = useSelector((state) => state.auth);

  const login = (user, token) => {
    dispatch(setUser(user));
    dispatch(setToken(token));
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  const isAuthenticated = !!token;
  const isConsumer = user?.role === 'consumer';
  const isFarmer = user?.role === 'farmer';
  const isAdmin = user?.role === 'admin';

  return {
    user,
    token,
    loading,
    error,
    isAuthenticated,
    isConsumer,
    isFarmer,
    isAdmin,
    login,
    logout: handleLogout,
  };
};
