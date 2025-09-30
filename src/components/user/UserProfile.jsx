import { useState, useEffect } from 'react';
import { userAPI } from '../../services/api';
import './UserProfile.css';

const UserProfile = ({ user }) => {
  const [profileData, setProfileData] = useState({
    name: '',
    phone: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // 사용자 데이터 초기화
  useEffect(() => {
    if (user) {
      setProfileData({
        name: user.name || '',
        phone: user.contact || ''
      });
    }
  }, [user]);

  // 프로필 입력 핸들러
  const handleProfileInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // 프로필 업데이트
  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    const userId = user?.userId || user?.id || user?.user_id;

    if (!userId) {
      setError('사용자 정보를 찾을 수 없습니다.');
      setLoading(false);
      return;
    }

    try {
      const updateData = {
        ...user,
        name: profileData.name,
        contact: profileData.phone
      };
      
      await userAPI.updateUser(userId, updateData);
      setSuccess('프로필이 성공적으로 업데이트되었습니다.');
    } catch (error) {
      console.error('프로필 업데이트 실패:', error);
      setError('프로필 업데이트에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="user-profile">
      <div className="profile-header">
        <h2>프로필 수정</h2>
        <p>개인 정보를 수정할 수 있습니다.</p>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <form onSubmit={handleUpdateProfile} className="profile-form">
        <div className="form-group">
          <label>이름</label>
          <input
            type="text"
            name="name"
            value={profileData.name}
            onChange={handleProfileInputChange}
            required
          />
        </div>
        <div className="form-group">
          <label>전화번호</label>
          <input
            type="tel"
            name="phone"
            value={profileData.phone}
            onChange={handleProfileInputChange}
          />
        </div>
        <div className="form-actions">
          <button type="submit" disabled={loading}>
            {loading ? '저장 중...' : '저장'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserProfile;
