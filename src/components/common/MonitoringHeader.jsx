import { useState } from 'react';
import './Header.css';

const MonitoringHeader = ({ user, onLogout, onNavigateToAdmin, onCctvCountChange }) => {
  const [isAdminMenuOpen, setIsAdminMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [activeCctvCount, setActiveCctvCount] = useState(16); // 현재 활성화된 개수를 state로 관리

  // CCTV 개수 옵션
  const cctvCounts = [1, 4, 9, 16];

  // CCTV 송출 수 변경 핸들러
  const handleCctvCountChange = (count) => {
    setActiveCctvCount(count);
    // 부모 컴포넌트에 변경된 값 전달
    if (onCctvCountChange) {
      onCctvCountChange(count);
    }
  };

  // 관리 메뉴 토글
  const handleAdminMenuToggle = () => {
    setIsAdminMenuOpen(!isAdminMenuOpen);
    setIsUserMenuOpen(false);
  };

  // 사용자 메뉴 토글
  const handleUserMenuToggle = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
    setIsAdminMenuOpen(false);
  };

  // 로그아웃 처리
  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    }
    setIsUserMenuOpen(false);
  };

  // 프로필 수정 페이지로 이동
  const handleProfile = () => {
    if (onNavigateToAdmin) {
      onNavigateToAdmin('/user/profile');
    }
    setIsUserMenuOpen(false);
  };

  // 사용자 관리로 이동
  const handleUserManagement = () => {
    if (onNavigateToAdmin) {
      onNavigateToAdmin('/admin/users');
    }
    setIsAdminMenuOpen(false);
  };


  return (
    <header className="header">
      <div className="header-left">
        <span className="back-arrow">←</span>
        <h1 className="title">선별관제 모니터링</h1>
      </div>
      
      <div className="header-right">
        {/* CCTV 총 수 */}
        <div className="header-center">
          <span className="cctv-label">CCTV 송출 수</span>
          <div className="count-badges">
            {cctvCounts.map((count) => (
              <button 
                key={count}
                className={`badge ${count === activeCctvCount ? 'active' : ''}`}
                onClick={() => handleCctvCountChange(count)}
              >
                {count}
              </button>
            ))}
          </div>
        </div>
        
        {/* 사용자 메뉴 */}
        <div className="user-menu">
          <button className="user-btn" onClick={handleUserMenuToggle}>
            {user?.name || '사용자'}
          </button>
          {isUserMenuOpen && (
            <div className="user-dropdown">
              <button className="menu-item" onClick={handleProfile}>프로필 수정</button>
              <button className="menu-item" onClick={handleLogout}>로그아웃</button>
            </div>
          )}
        </div>

        {/* 관리자만 관리 메뉴 표시 */}
        {user?.is_admin && (
          <div className="admin-menu">
            <button className="menu-btn" onClick={handleAdminMenuToggle}>⋮</button>
            {isAdminMenuOpen && (
              <div className="menu-dropdown">
                <button className="menu-item" onClick={handleUserManagement}>사용자 관리</button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default MonitoringHeader;
