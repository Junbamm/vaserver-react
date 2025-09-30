import { TOKEN_KEYS } from './constants';

// 토큰 저장
export const setTokens = (accessToken, refreshToken, userInfo) => {
  localStorage.setItem(TOKEN_KEYS.ACCESS_TOKEN, accessToken);
  localStorage.setItem(TOKEN_KEYS.REFRESH_TOKEN, refreshToken);
  localStorage.setItem(TOKEN_KEYS.USER_INFO, JSON.stringify(userInfo));
};

// 토큰 가져오기
export const getAccessToken = () => {
  return localStorage.getItem(TOKEN_KEYS.ACCESS_TOKEN);
};

export const getRefreshToken = () => {
  return localStorage.getItem(TOKEN_KEYS.REFRESH_TOKEN);
};

export const getUserInfo = () => {
  const userInfo = localStorage.getItem(TOKEN_KEYS.USER_INFO);
  return userInfo ? JSON.parse(userInfo) : null;
};

// 로그인 상태 확인
export const isAuthenticated = () => {
  const accessToken = getAccessToken();
  const userInfo = getUserInfo();
  return !!(accessToken && userInfo);
};

// 관리자 권한 확인
export const isAdmin = () => {
  const userInfo = getUserInfo();
  return userInfo?.isAdmin || false;
};

// 로그아웃 (토큰 삭제)
export const clearTokens = () => {
  localStorage.removeItem(TOKEN_KEYS.ACCESS_TOKEN);
  localStorage.removeItem(TOKEN_KEYS.REFRESH_TOKEN);
  localStorage.removeItem(TOKEN_KEYS.USER_INFO);
};

// JWT 토큰 디코딩 (만료 시간 확인용)
export const decodeToken = (token) => {
  try {
    const payload = token.split('.')[1];
    const decodedPayload = atob(payload);
    return JSON.parse(decodedPayload);
  } catch (error) {
    console.error('Token decode error:', error);
    return null;
  }
};

// 토큰 만료 확인
export const isTokenExpired = (token) => {
  const decoded = decodeToken(token);
  if (!decoded || !decoded.exp) {
    return true;
  }
  
  const currentTime = Date.now() / 1000;
  return decoded.exp < currentTime;
};

// 토큰 만료까지 남은 시간 (밀리초)
export const getTokenExpirationTime = (token) => {
  const decoded = decodeToken(token);
  if (!decoded || !decoded.exp) {
    return 0;
  }
  
  const currentTime = Date.now() / 1000;
  const remainingTime = decoded.exp - currentTime;
  return remainingTime > 0 ? remainingTime * 1000 : 0;
};
