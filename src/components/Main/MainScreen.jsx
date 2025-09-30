import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MonitoringHeader from '../common/MonitoringHeader';
import './MainScreen.css';

const MainScreen = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [cctvCount, setCctvCount] = useState(16); // CCTV 송출 수 상태

  // 관리자 페이지로 이동
  const handleNavigateToAdmin = (path) => {
    navigate(path);
  };

  // CCTV 송출 수 변경 핸들러
  const handleCctvCountChange = (count) => {
    setCctvCount(count);
  };

  // 타임라인 데이터 - 빈 배열로 변경
  const timelineData = [];

  return (
    <div className="main-screen">
      {/* 헤더 */}
      <MonitoringHeader 
        user={user}
        onLogout={onLogout}
        onNavigateToAdmin={handleNavigateToAdmin}
        onCctvCountChange={handleCctvCountChange}
      />
      
      {/* 메인 콘텐츠 */}
      <div className="main-content">
        {/* 사이드바 */}
        <div className="sidebar">
          <div className="timeline">
            <h3>이벤트 타임라인</h3>
            <div className="timeline-content">
              {timelineData.length === 0 ? (
                <div className="no-timeline-data">
                  타임라인 데이터가 없습니다.
                </div>
              ) : (
                timelineData.map((item, index) => (
                  <div key={index} className="timeline-item">
                    <span className="timeline-time">{item.time}</span>
                    <span className="timeline-event">{item.event}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* 비디오 영역 */}
        <div className="video-area">
          <div className={`video-grid grid-${cctvCount}`}>
            {Array.from({ length: cctvCount }, (_, index) => (
              <div key={index} className="video-cell">
                <div className="video-placeholder">
                  cctv {index + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainScreen;
