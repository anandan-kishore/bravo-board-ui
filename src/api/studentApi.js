import api from './axios';

//used to load student
export const getStudents = () => {
  return api.get('/students');
};

export const getStudent = (id) => {
  return api.get(`/students/${id}`);
};

//used to update student
export const createStudent = (student) => {
  return api.post('/students', student);
};

export const updateStudent = (id, student) => {
  return api.put(`/students/${id}`, student);
};

export const deleteStudent = (id) => {
  return api.delete(`/students/${id}`);
};
