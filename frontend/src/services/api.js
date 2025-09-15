const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    Authorization: token ? `Bearer ${token}` : '',
  };
};

// Auth
export const login = async (credentials) => {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });
  if (!response.ok) throw new Error('Login failed');
  return response.json();
};

export const register = async (userData) => {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  if (!response.ok) throw new Error('Registration failed');
  return response.json();
};

// User
export const getUserProfile = async () => {
  const response = await fetch(`${API_BASE_URL}/users/profile`, {
    headers: getAuthHeaders(),
  });
  if (!response.ok) throw new Error('Failed to fetch profile');
  return response.json();
};

export const updateUserProfile = async (userData) => {
  const response = await fetch(`${API_BASE_URL}/users/profile`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(userData),
  });
  if (!response.ok) throw new Error('Failed to update profile');
  return response.json();
};

// Bills
export const getBills = async () => {
  const response = await fetch(`${API_BASE_URL}/bills`, {
    headers: getAuthHeaders(),
  });
  if (!response.ok) throw new Error('Failed to fetch bills');
  return response.json();
};

// Payments
export const getPayments = async () => {
  const response = await fetch(`${API_BASE_URL}/payments`, {
    headers: getAuthHeaders(),
  });
  if (!response.ok) throw new Error('Failed to fetch payments');
  return response.json();
};

export const createPayment = async (paymentData) => {
  const response = await fetch(`${API_BASE_URL}/payments`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(paymentData),
  });
  if (!response.ok) throw new Error('Failed to create payment');
  return response.json();
};

// Complaints
export const getComplaints = async () => {
  const response = await fetch(`${API_BASE_URL}/complaints`, {
    headers: getAuthHeaders(),
  });
  if (!response.ok) throw new Error('Failed to fetch complaints');
  return response.json();
};

export const createComplaint = async (complaintData) => {
  const response = await fetch(`${API_BASE_URL}/complaints`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(complaintData),
  });
  if (!response.ok) throw new Error('Failed to create complaint');
  return response.json();
};

// Notifications
export const getNotifications = async () => {
  const response = await fetch(`${API_BASE_URL}/notifications`, {
    headers: getAuthHeaders(),
  });
  if (!response.ok) throw new Error('Failed to fetch notifications');
  return response.json();
};

// Admin APIs
export const getAllUsers = async () => {
  const response = await fetch(`${API_BASE_URL}/users`, {
    headers: getAuthHeaders(),
  });
  if (!response.ok) throw new Error('Failed to fetch users');
  return response.json();
};

export const getAllRooms = async () => {
  const response = await fetch(`${API_BASE_URL}/rooms`, {
    headers: getAuthHeaders(),
  });
  if (!response.ok) throw new Error('Failed to fetch rooms');
  return response.json();
};

export const getAllBills = async () => {
  const response = await fetch(`${API_BASE_URL}/bills/all`, {
    headers: getAuthHeaders(),
  });
  if (!response.ok) throw new Error('Failed to fetch bills');
  return response.json();
};

export const getAllPayments = async () => {
  const response = await fetch(`${API_BASE_URL}/payments/all`, {
    headers: getAuthHeaders(),
  });
  if (!response.ok) throw new Error('Failed to fetch payments');
  return response.json();
};

export const getIncomeExpenseReport = async () => {
  const response = await fetch(`${API_BASE_URL}/reports/income-expense`, {
    headers: getAuthHeaders(),
  });
  if (!response.ok) throw new Error('Failed to fetch report');
  return response.json();
};
