export const BACKEND_URL =
  'https://student-enrollment-management-api-restful.onrender.com/api/v1';

export const headers = {
  Authorization: `Bearer ${localStorage.getItem('token')}`,
  'Content-Type': 'application/json',
};

export const IS_GUEST = localStorage.getItem('guest') !== null;