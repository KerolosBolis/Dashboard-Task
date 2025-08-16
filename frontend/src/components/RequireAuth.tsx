// hoc/RequireAuth.tsx
import React, { type ReactNode, useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../hooks/useRedux';
import { login } from '../features/auth/authSlice';

interface RequireAuthProps {
  children: ReactNode;
}

const RequireAuth: React.FC<RequireAuthProps> = ({ children }) => {
  const dispatch = useAppDispatch();
  const token = useAppSelector((state) => state.auth.token);
  const isLoggedIn = useAppSelector((state) => state.auth.isLoggedIn);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check localStorage for token on page reload
    const storedToken = localStorage.getItem('token');
    if (storedToken && !isLoggedIn) {
      // You need to retrieve email and password from somewhere (e.g., localStorage or another secure place)
      const storedEmail = localStorage.getItem('email');
      const storedPassword = localStorage.getItem('password');
      if (storedEmail && storedPassword) {
        dispatch(login({ email: storedEmail, password: storedPassword }));
      }
    }
    setLoading(false);
  }, [dispatch, isLoggedIn]);

  if (loading) return <div>Loading...</div>;

  if (!token) return <Navigate to="/" replace />;

  return <>{children}</>;
};

export default RequireAuth;
