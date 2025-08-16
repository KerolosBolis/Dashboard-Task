import axios from 'axios';

const API_URL = 'http://localhost:5000/api/auth';

interface AuthData {
  email: string;
  password: string;
}

// Signup
export const signupAPI = async (data: AuthData) => {
  const response = await axios.post(`${API_URL}/signup`, data);
  return response.data; // { token: "..." }
};

// Login
export const loginAPI = async (data: AuthData) => {
  const response = await axios.post(`${API_URL}/login`, data);
  return response.data; // { token: "..." }
};
