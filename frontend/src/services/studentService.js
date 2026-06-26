import { request } from './api';

export const createStudent = (studentData) => request('/students', {
  method: 'POST',
  body: JSON.stringify(studentData),
});

export const getStudents = (query) => request(`/students?query=${encodeURIComponent(query || '')}`);
