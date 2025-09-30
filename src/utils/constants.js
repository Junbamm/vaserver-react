// API 기본 설정
export const API_BASE_URL = 'http://localhost:8080';

// API 엔드포인트
export const API_ENDPOINTS = {
  // 인증 관련
  LOGIN: '/login',
  LOGOUT: '/logout', 
  REFRESH_TOKEN: '/token/refresh',
  
  // 사용자 관리
  USERS: '/users',
  USER_BY_ID: (id) => `/users/${id}`,
  UPDATE_PASSWORD: (id) => `/users/${id}/password`,
  
  // 로그인 히스토리
  LOGIN_HISTORY: '/login-history'
};

// JWT 토큰 관련
export const TOKEN_KEYS = {
  ACCESS_TOKEN: 'accessToken',
  REFRESH_TOKEN: 'refreshToken',
  USER_INFO: 'userInfo'
};

// HTTP 상태 코드
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500
};

// 페이지네이션 기본값
export const PAGINATION = {
  DEFAULT_PAGE: 0,
  DEFAULT_SIZE: 10,
  DEFAULT_SORT: 'userId:ASC'
};
