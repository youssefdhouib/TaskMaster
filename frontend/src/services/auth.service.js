import api from './api';

const register = (nom, prenom, email, motDePasse) => {
  return api.post('/auth/register', {
    nom,
    prenom,
    email,
    motDePasse,
  });
};

const login = (email, motDePasse) => {
  return api
    .post('/auth/login', {
      email,
      motDePasse,
    })
    .then((response) => {
      if (response.data.token) {
        localStorage.setItem('user', JSON.stringify(response.data));
      }
      return response.data;
    });
};

const logout = () => {
  localStorage.removeItem('user');
};

const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem('user'));
};

const authService = {
  register,
  login,
  logout,
  getCurrentUser,
};

export default authService;
