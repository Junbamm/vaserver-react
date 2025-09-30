import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginForm from './components/Login/LoginForm';
import MainScreen from './components/Main/MainScreen';
import AdminLayout from './components/admin/AdminLayout';
import UserManagement from './components/admin/UserManagement';
import UserProfile from './components/user/UserProfile';
import UserPassword from './components/user/UserPassword';
import { isAuthenticated, getUserInfo, clearTokens } from './utils/auth';
import { authAPI } from './services/api';
import './App.css';

const App = () => {
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // 컴포넌트 마운트 시 인증 상태 확인
  useEffect(() => {
    const checkAuthStatus = () => {
      if (isAuthenticated()) {
        const userInfo = getUserInfo();
        setUser(userInfo);
        setIsLoggedIn(true);
      }
      setIsLoading(false);
    };

    checkAuthStatus();
  }, []);

  // 로그인 성공 처리
  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
  };

  // 로그아웃 처리
  const handleLogout = async () => {
    try {
      // 백엔드 로그아웃 API 호출
      await authAPI.logout();
    } catch (error) {
      // API 실패해도 로컬 토큰은 삭제
      console.error('로그아웃 API 실패:', error);
    } finally {
      // 로컬 토큰 삭제 및 상태 초기화
      clearTokens();
      setUser(null);
      setIsLoggedIn(false);
    }
  };

  // 로딩 중 화면
  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner" aria-label="로딩 중">
          로딩 중...
        </div>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        {/* 로그인 페이지 */}
        <Route 
          path="/login" 
          element={
            isLoggedIn ? (
              <Navigate to="/" replace />
            ) : (
              <LoginForm onLoginSuccess={handleLoginSuccess} />
            )
          } 
        />
        
        {/* CCTV 모니터링 화면 (메인) */}
        <Route 
          path="/" 
          element={
            isLoggedIn ? (
              <MainScreen 
                user={user} 
                onLogout={handleLogout}
              />
            ) : (
              <Navigate to="/login" replace />
            )
          } 
        />
        
        {/* 로그인된 사용자만 접근 가능한 페이지들 */}
        {isLoggedIn ? (
          <>
            {/* 사용자 페이지들 */}
            <Route 
              path="/user/profile" 
              element={
                <AdminLayout title="프로필 수정" onLogout={handleLogout}>
                  <UserProfile user={user} />
                </AdminLayout>
              } 
            />
            
            <Route 
              path="/user/password" 
              element={
                <AdminLayout title="비밀번호 변경" onLogout={handleLogout}>
                  <UserPassword user={user} />
                </AdminLayout>
              } 
            />
          
            
            <Route 
              path="/admin/users" 
              element={
                <AdminLayout title="사용자 관리" onLogout={handleLogout}>
                  <UserManagement />
                </AdminLayout>
              } 
            />
            
            
            {/* 기본 라우트 리다이렉트 */}
            <Route path="/admin" element={<Navigate to="/admin/users" replace />} />
            <Route path="/user" element={<Navigate to="/user/profile" replace />} />
          </>
        ) : (
          // 로그인하지 않은 경우 페이지 접근 시 로그인으로 리다이렉트
          <>
            <Route path="/admin/*" element={<Navigate to="/login" replace />} />
            <Route path="/user/*" element={<Navigate to="/login" replace />} />
          </>
        )}
        
        {/* 기타 경로는 메인으로 리다이렉트 */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
