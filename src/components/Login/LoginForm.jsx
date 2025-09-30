import { useState } from 'react';
import { authAPI } from '../../services/api';
import { setTokens } from '../../utils/auth';
import './LoginForm.css';

const LoginForm = ({ onLoginSuccess }) => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // 입력값 변경 처리
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // 입력 시 에러 메시지 제거
    if (error) setError('');
  };

  // 로그인 제출 처리
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // 입력값 검증
    if (!formData.username.trim()) {
      setError('사용자명을 입력해주세요.');
      return;
    }
    
    if (!formData.password.trim()) {
      setError('비밀번호를 입력해주세요.');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      console.log('로그인 시작:', formData.username);
      
      // 백엔드 로그인 API 호출
      const response = await authAPI.login(formData.username, formData.password);
      
      // JWT 토큰과 사용자 정보 저장
      setTokens(response.accessToken, response.refreshToken, response.user);
      console.log('로그인 성공');
      
      // 로그인 성공 콜백 호출
      if (onLoginSuccess) {
        onLoginSuccess(response.user);
      }
      
    } catch (err) {
      console.error('로그인 실패:', err.response?.status);
      console.error('에러 상세:', err.response?.data);
      
      // 에러 메시지 설정
      if (err.response?.status === 404 || err.response?.status === 401) {
        setError('아이디 또는 비밀번호가 올바르지 않습니다.');
      } else if (err.response?.status >= 500) {
        setError('서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
      } else {
        setError('로그인 중 오류가 발생했습니다.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  // 메인서버 등록/수정 버튼 처리
  const handleServerConfig = () => {
    console.log('메인서버 등록/수정 기능');
  };

  return (
    <div className="login-container">
      <div className="login-form-wrapper">
        <form className="login-form" onSubmit={handleSubmit}>
          {/* 에러 메시지 */}
          {error && (
            <div className="error-message" role="alert">
              {error}
            </div>
          )}

          {/* Username 입력창 */}
          <input
            name="username"
            type="text"
            className="login-input"
            placeholder="Username"
            value={formData.username}
            onChange={handleInputChange}
            disabled={isLoading}
            required
          />

          {/* Password 입력창 */}
          <input
            name="password"
            type="password"
            className="login-input"
            placeholder="Password"
            value={formData.password}
            onChange={handleInputChange}
            disabled={isLoading}
            required
          />

          {/* 접속 버튼 */}
          <button
            type="submit"
            className="login-button"
            disabled={isLoading}
          >
            {isLoading ? '접속 중...' : '접속'}
          </button>

          {/* 메인서버 등록/수정 버튼 */}
          <button
            type="button"
            className="server-button"
            onClick={handleServerConfig}
          >
            메인서버 등록/수정
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
