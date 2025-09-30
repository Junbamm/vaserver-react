import { useNavigate, useLocation } from 'react-router-dom';
import './AdminSidebar.css';

const AdminSidebar = ({ currentPath }) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // 현재 경로로 사용자 페이지인지 관리자 페이지인지 판단
  const isUserPage = location.pathname.startsWith('/user');

  // 사용자 메뉴 항목들
  const userMenuItems = [
    { 
      path: '/', 
      label: '홈', 
      description: '메인 화면으로'
    },
    { 
      path: '/user/profile', 
      label: '프로필 수정', 
      description: '개인정보 수정'
    },
    { 
      path: '/user/password', 
      label: '비밀번호 변경', 
      description: '비밀번호 변경'
    }
  ];

  // 관리자 메뉴 항목들
  const adminMenuItems = [
    { 
      path: '/', 
      label: '홈', 
      description: '메인 화면으로'
    },
    { 
      path: '/admin/users', 
      label: '사용자 관리', 
      description: '사용자 추가/수정/삭제'
    }
  ];

  // 현재 페이지에 따라 메뉴 선택
  const menuItems = isUserPage ? userMenuItems : adminMenuItems;
  const sidebarTitle = isUserPage ? '계정 설정' : '관리자 메뉴';

  // 메뉴 클릭 처리
  const handleMenuClick = (path) => {
    navigate(path);
  };

  return (
    <div className="admin-sidebar">
      <div className="sidebar-header">
        <h2 className="sidebar-title">{sidebarTitle}</h2>
      </div>
      
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <button
            key={item.path}
            className={`sidebar-item ${currentPath === item.path ? 'active' : ''}`}
            onClick={() => handleMenuClick(item.path)}
          >
            <div className="sidebar-item-content">
              <div className="sidebar-text">
                <span className="sidebar-label">
                  {item.label}
                </span>
                <span className="sidebar-description">{item.description}</span>
              </div>
            </div>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default AdminSidebar;
