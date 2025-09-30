import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import AdminHeader from '../common/AdminHeader';
import AdminSidebar from './AdminSidebar';
import './AdminLayout.css';

const AdminLayout = ({ title, children, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // 뒤로가기 처리 (CCTV 모니터링으로)
  const handleNavigateBack = () => {
    navigate('/');
  };

  return (
    <div className="admin-layout">
      {/* 관리자 헤더 */}
      <AdminHeader 
        title={title}
        onLogout={onLogout}
        onNavigateBack={handleNavigateBack}
      />

      {/* 메인 콘텐츠 */}
      <div className="admin-content">
        {/* 왼쪽 사이드바 */}
        <AdminSidebar currentPath={location.pathname} />
        
        {/* 오른쪽 메인 영역 */}
        <div className="admin-main">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
