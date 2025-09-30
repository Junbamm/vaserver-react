import axios from 'axios';
import { API_BASE_URL, API_ENDPOINTS, TOKEN_KEYS } from '../utils/constants';

// Axios 인스턴스 생성
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 요청 인터셉터: JWT 토큰 자동 첨부
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_KEYS.ACCESS_TOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 응답 인터셉터: 토큰 만료 시 자동 갱신
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        const refreshToken = localStorage.getItem(TOKEN_KEYS.REFRESH_TOKEN);
        if (refreshToken) {
          const response = await refreshAccessToken();
          const newToken = response.data.token;
          localStorage.setItem(TOKEN_KEYS.ACCESS_TOKEN, newToken);
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        logout();
        window.location.href = '/login';
      }
    }
    
    return Promise.reject(error);
  }
);

// 인증 API
export const authAPI = {
  // 로그인
  login: async (username, password) => {
    const response = await api.post(API_ENDPOINTS.LOGIN, {
      username,
      password
    });
    return response.data;
  },

  // 로그아웃
  logout: async () => {
    const token = localStorage.getItem(TOKEN_KEYS.ACCESS_TOKEN);
    
    const config = {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    };
    
    const response = await api.post(API_ENDPOINTS.LOGOUT, {}, config);
    return response.data;
  },

  // 토큰 갱신
  refreshToken: async () => {
    const response = await api.post(API_ENDPOINTS.REFRESH_TOKEN);
    return response.data;
  }
};

// 사용자 관리 API
export const userAPI = {
  // 사용자 목록 조회
  getUsers: async (params = {}) => {
    const response = await api.get(API_ENDPOINTS.USERS, { params });
    return response.data;
  },

  // 특정 사용자 조회
  getUser: async (id) => {
    const response = await api.get(API_ENDPOINTS.USER_BY_ID(id));
    return response.data;
  },

  // 사용자 생성
  createUser: async (userData) => {
    const response = await api.post(API_ENDPOINTS.USERS, userData);
    return response.data;
  },

  // 사용자 수정
  updateUser: async (id, userData) => {
    const response = await api.put(API_ENDPOINTS.USER_BY_ID(id), userData);
    return response.data;
  },

  // 사용자 삭제
  deleteUser: async (id) => {
    const response = await api.delete(API_ENDPOINTS.USER_BY_ID(id));
    return response.data;
  },

  // 비밀번호 변경
  updatePassword: async (userId, oldPassword, newPassword) => {
    const response = await api.put(`/users/${userId}/password`, {
      oldPassword,
      newPassword
    });
    return response.data;
  }
};

// 토큰 갱신 함수
const refreshAccessToken = async () => {
  const refreshToken = localStorage.getItem(TOKEN_KEYS.REFRESH_TOKEN);
  const response = await axios.post(`${API_BASE_URL}${API_ENDPOINTS.REFRESH_TOKEN}`, {}, {
    headers: {
      Authorization: `Bearer ${refreshToken}`
    }
  });
  return response;
};

// 로그아웃 함수
const logout = () => {
  localStorage.removeItem(TOKEN_KEYS.ACCESS_TOKEN);
  localStorage.removeItem(TOKEN_KEYS.REFRESH_TOKEN);
  localStorage.removeItem(TOKEN_KEYS.USER_INFO);
};

export default api;
