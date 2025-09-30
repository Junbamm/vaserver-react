import { useState } from 'react';
import './Header.css';

const AdminHeader = ({ title, onLogout, onNavigateBack }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // 메뉴 토글
  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // 로그아웃 처리
  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    }
  };

  // 뒤로가기 처리
  const handleBack = () => {
    if (onNavigateBack) {
      onNavigateBack();
    }
  };

  return (
    <header className="header">
      <div className="header-left">
        <span className="back-arrow" onClick={handleBack}>←</span>
        <h1 className="title">{title}</h1>
      </div>
      
      <div className="header-right">
        {/* CCTV 개수 없음 */}
        <button className="menu-btn" onClick={handleMenuToggle}>⋮</button>
        {isMenuOpen && (
          <div className="menu-dropdown">
            <button className="menu-item" onClick={handleLogout}>로그아웃</button>
          </div>
        )}
      </div>
    </header>
  );
};

export default AdminHeader;
