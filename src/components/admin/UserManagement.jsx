import { useState, useMemo } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  createColumnHelper,
  flexRender,
} from '@tanstack/react-table';
import { userAPI } from '../../services/api';
import { usePagination } from '../../hooks/usePagination';
import Pagination from '../common/Pagination';
import './UserManagement.css';

const columnHelper = createColumnHelper();

const UserManagement = () => {
  // 데이터 상태
  const [data, setData] = useState([]);
  
  // 페이징 훅 사용
  const {
    pagination,
    sorting,
    globalFilter,
    totalCount,
    isLoading,
    error,
    setPagination,
    setSorting,
    setGlobalFilter,
    setError,
    refreshData,
  } = usePagination(async (params) => {
    const response = await userAPI.getUsers(params);
    setData(response.list || []);
    return response;
  });
  
  // 모달 상태
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  
  // 새 사용자 폼 데이터
  const [newUser, setNewUser] = useState({
    name: '',
    contact: '',
    account: '',
    password: '',
    is_admin: false
  });

  // 수정 사용자 폼 데이터
  const [editUser, setEditUser] = useState({
    user_id: '',
    name: '',
    contact: '',
    account: '',
    is_admin: false
  });

  // 테이블 컬럼 정의
  const columns = useMemo(
    () => [
      columnHelper.accessor('user_id', {
        header: 'ID',
        size: 80,
        enableSorting: true,
        id: 'userId',
      }),
      columnHelper.accessor('name', {
        header: '이름',
        size: 100,
        enableSorting: true,
        cell: (info) => (
          <div className="user-name">
            <span>{info.getValue()}</span>
          </div>
        ),
      }),
      columnHelper.accessor('account', {
        header: '계정',
        size: 120,
        enableSorting: true,
      }),
      columnHelper.accessor('contact', {
        header: '연락처',
        size: 150,
        enableSorting: false,
      }),
      columnHelper.accessor('is_admin', {
        header: '권한',
        size: 100,
        enableSorting: true,
        id: 'isAdmin',
        cell: (info) => (
          <span className={`role-badge ${info.getValue() ? 'admin' : 'user'}`}>
            {info.getValue() ? '관리자' : '일반'}
          </span>
        ),
      }),
      columnHelper.display({
        id: 'actions',
        header: '관리',
        size: 150,
        cell: (info) => (
          <div className="action-buttons">
            <button 
              className="edit-button"
              onClick={() => handleEditUser(info.row.original)}
              disabled={isLoading}
            >
              수정
            </button>
            <button 
              className="delete-button"
              onClick={() => handleDeleteUser(info.row.original.user_id)}
              disabled={isLoading}
            >
              삭제
            </button>
          </div>
        ),
      }),
    ],
    [isLoading]
  );

  // React Table 설정 (서버사이드 페이징)
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    manualSorting: true,
    manualFiltering: true,
    pageCount: Math.ceil(totalCount / pagination.pageSize),
    state: {
      pagination,
      sorting,
      globalFilter,
    },
    onPaginationChange: setPagination,
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
  });


  // 사용자 추가
  const handleAddUser = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await userAPI.createUser(newUser);
      
      // 성공 시 목록 새로고침 및 폼 초기화
      await refreshData();
      setNewUser({
        name: '',
        contact: '',
        account: '',
        password: '',
        is_admin: false
      });
      setIsAddModalOpen(false);
      
    } catch (err) {
      console.error('사용자 추가 실패:', err);
      if (err.response?.status === 409) {
        setError('이미 존재하는 계정입니다.');
      } else {
        setError('사용자 추가에 실패했습니다.');
      }
    }
  };

  // 사용자 수정 모달 열기
  const handleEditUser = (user) => {
    setEditingUser(user);
    setEditUser({
      user_id: user.user_id,
      name: user.name,
      contact: user.contact,
      account: user.account,
      is_admin: user.is_admin
    });
    setIsEditModalOpen(true);
  };

  // 사용자 수정 실행
  const handleUpdateUser = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await userAPI.updateUser(editUser.user_id, editUser);
      
      // 성공 시 목록 새로고침 및 모달 닫기
      await refreshData();
      setIsEditModalOpen(false);
      setEditingUser(null);
      
    } catch (err) {
      console.error('사용자 수정 실패:', err);
      if (err.response?.status === 404) {
        setError('사용자를 찾을 수 없습니다.');
      } else if (err.response?.status === 409) {
        setError('이미 존재하는 계정입니다.');
      } else {
        setError('사용자 수정에 실패했습니다.');
      }
    }
  };

  // 사용자 삭제
  const handleDeleteUser = async (userId) => {
    if (!window.confirm('정말로 이 사용자를 삭제하시겠습니까?')) {
      return;
    }

    try {
      await userAPI.deleteUser(userId);
      await refreshData(); // 목록 새로고침
    } catch (err) {
      console.error('사용자 삭제 실패:', err);
      setError('사용자 삭제에 실패했습니다.');
    }
  };

  // 새 사용자 입력값 변경 처리
  const handleNewUserInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNewUser(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // 수정 사용자 입력값 변경 처리
  const handleEditUserInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEditUser(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  return (
    <div className="user-management">
      {/* 헤더 */}
      <div className="user-management-header">
        <h2>사용자 관리</h2>
        <div className="header-actions">
          <div className="search-box">
            <input
              type="text"
              placeholder="검색"
              value={globalFilter ?? ''}
              onChange={(e) => setGlobalFilter(e.target.value)}
              className="search-input"
            />
          </div>
          <button 
            className="add-button"
            onClick={() => setIsAddModalOpen(true)}
            disabled={isLoading}
          >
            + 사용자 추가
          </button>
        </div>
      </div>

      {/* 에러 메시지 */}
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {/* 테이블 */}
      <div className="table-container">
        {isLoading && <div className="loading-overlay">로딩 중...</div>}
        
        <table className="user-table">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    style={{ width: header.getSize() }}
                    className={header.column.getCanSort() ? 'sortable' : ''}
                  >
                    {header.isPlaceholder ? null : (
                      <div
                        onClick={header.column.getToggleSortingHandler()}
                        className="header-content"
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                        {header.column.getCanSort() && (
                          <span className="sort-indicator">
                            {{
                              asc: '↑',
                              desc: '↓',
                            }[header.column.getIsSorted()] ?? '↕'}
                          </span>
                        )}
                      </div>
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="no-data">
                  {isLoading ? '로딩 중...' : '조건에 맞는 사용자가 없습니다.'}
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} style={{ width: cell.column.getSize() }}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* 페이지네이션 */}
      <Pagination table={table} totalCount={totalCount} />

      {/* 사용자 추가 모달 */}
      {isAddModalOpen && (
        <div className="modal-overlay" onClick={() => setIsAddModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>사용자 추가</h3>
            <form onSubmit={handleAddUser}>
              <div className="form-group">
                <label>이름 *</label>
                <input
                  type="text"
                  name="name"
                  value={newUser.name}
                  onChange={handleNewUserInputChange}
                  required
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <label>계정 *</label>
                <input
                  type="text"
                  name="account"
                  value={newUser.account}
                  onChange={handleNewUserInputChange}
                  required
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <label>연락처 *</label>
                <input
                  type="text"
                  name="contact"
                  value={newUser.contact}
                  onChange={handleNewUserInputChange}
                  pattern="[0-9]+"
                  required
                  className="form-input"
                  placeholder="숫자만 입력"
                />
              </div>
              
              <div className="form-group">
                <label>비밀번호 *</label>
                <input
                  type="password"
                  name="password"
                  value={newUser.password}
                  onChange={handleNewUserInputChange}
                  required
                  className="form-input"
                />
              </div>
              
              <div className="form-group checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    name="is_admin"
                    checked={newUser.is_admin}
                    onChange={handleNewUserInputChange}
                  />
                  관리자 권한
                </label>
              </div>
              
              <div className="modal-actions">
                <button 
                  type="button" 
                  onClick={() => setIsAddModalOpen(false)}
                  className="cancel-button"
                >
                  취소
                </button>
                <button 
                  type="submit" 
                  disabled={isLoading}
                  className="submit-button"
                >
                  {isLoading ? '추가 중...' : '추가'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 사용자 수정 모달 */}
      {isEditModalOpen && (
        <div className="modal-overlay" onClick={() => setIsEditModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>사용자 수정</h3>
            <form onSubmit={handleUpdateUser}>
              <div className="form-group">
                <label>ID</label>
                <input
                  type="text"
                  value={editUser.user_id}
                  disabled
                  className="form-input"
                  style={{ backgroundColor: '#404040', color: '#888888' }}
                />
              </div>

              <div className="form-group">
                <label>이름 *</label>
                <input
                  type="text"
                  name="name"
                  value={editUser.name}
                  onChange={handleEditUserInputChange}
                  required
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <label>계정 *</label>
                <input
                  type="text"
                  name="account"
                  value={editUser.account}
                  onChange={handleEditUserInputChange}
                  required
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <label>연락처 *</label>
                <input
                  type="text"
                  name="contact"
                  value={editUser.contact}
                  onChange={handleEditUserInputChange}
                  pattern="[0-9]+"
                  required
                  className="form-input"
                  placeholder="숫자만 입력"
                />
              </div>
              
              <div className="form-group checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    name="is_admin"
                    checked={editUser.is_admin}
                    onChange={handleEditUserInputChange}
                  />
                  관리자 권한
                </label>
              </div>
              
              <div className="modal-actions">
                <button 
                  type="button" 
                  onClick={() => setIsEditModalOpen(false)}
                  className="cancel-button"
                >
                  취소
                </button>
                <button 
                  type="submit" 
                  disabled={isLoading}
                  className="submit-button"
                >
                  {isLoading ? '수정 중...' : '수정'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;
