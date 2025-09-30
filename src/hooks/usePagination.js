import { useState, useEffect } from 'react';
import { createInitialPaginationState, createPaginationParams } from '../utils/pagination';

/**
 * 서버사이드 페이지네이션을 위한 커스텀 훅
 * @param {Function} loadDataFn - 데이터를 로드하는 함수
 * @param {number} initialPageSize - 초기 페이지 크기 (기본: 10)
 * @returns {object} 페이지네이션 관련 상태와 함수들
 */
export const usePagination = (loadDataFn, initialPageSize = 10) => {
  // 페이징 상태
  const [pagination, setPagination] = useState(
    createInitialPaginationState(initialPageSize)
  );
  const [sorting, setSorting] = useState([
    { id: 'userId', desc: true }
  ]);
  const [globalFilter, setGlobalFilter] = useState('');
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // 페이징, 정렬, 검색 상태 변경 시 데이터 로드
  useEffect(() => {
    loadData();
  }, [pagination, sorting, globalFilter]);

  // 데이터 로드 함수
  const loadData = async () => {
    setIsLoading(true);
    setError('');
    
    try {
      // API 파라미터 생성
      const params = createPaginationParams(pagination, sorting, globalFilter);
      
      // 데이터 로드 함수 호출
      const response = await loadDataFn(params);
      
      // 응답 처리
      setTotalCount(response.total || 0);
      
      return response;
      
    } catch (err) {
      console.error('데이터 로드 실패:', err);
      setError('데이터를 불러오는데 실패했습니다.');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // 페이지 새로고침 함수
  const refreshData = () => {
    loadData();
  };

  // 첫 페이지로 이동하면서 데이터 새로고침
  const resetAndRefresh = () => {
    setPagination(prev => ({ ...prev, pageIndex: 0 }));
  };

  return {
    // 상태
    pagination,
    sorting,
    globalFilter,
    totalCount,
    isLoading,
    error,
    
    // 상태 변경 함수
    setPagination,
    setSorting,
    setGlobalFilter,
    setError,
    
    // 액션 함수
    loadData,
    refreshData,
    resetAndRefresh,
  };
};
