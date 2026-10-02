export const getStudentProfile = async () => {
  const token = localStorage.getItem('token');

  if (!token) {
    const error = new Error('No authentication token found');
    error.status = 401;
    throw error;
  }

  const response = await fetch('http://localhost:5000/api/students/profile', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    const error = new Error(data.message || 'Failed to fetch student profile');
    error.status = response.status;
    throw error;
  }

  return data.data;
};

export const updateStudentProfile = async (profileData) => {
  const token = localStorage.getItem('token');

  if (!token) {
    const error = new Error('No authentication token found');
    error.status = 401;
    throw error;
  }

  const response = await fetch('http://localhost:5000/api/students/profile', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(profileData),
  });

  const data = await response.json();

  if (!response.ok) {
    const error = new Error(data.message || 'Failed to update student profile');
    error.status = response.status;
    throw error;
  }

  return data.data;
};
