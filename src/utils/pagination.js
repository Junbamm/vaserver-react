/**
 * 페이지네이션 관련 유틸리티 함수들
 */

/**
 * 페이지 번호 버튼 배열을 생성하는 함수
 * @param {number} currentPage - 현재 페이지 (0-based)
 * @param {number} totalPages - 전체 페이지 수
 * @param {number} maxButtons - 최대 표시할 버튼 개수 (기본: 5)
 * @returns {number[]} 표시할 페이지 번호 배열
 */
export const generatePageNumbers = (currentPage, totalPages, maxButtons = 5) => {
  if (totalPages <= 0) return [];
  
  // 시작 페이지 계산 (현재 페이지를 중심으로)
  let startPage = Math.max(0, currentPage - Math.floor(maxButtons / 2));
  let endPage = Math.min(totalPages - 1, startPage + maxButtons - 1);
  
  // 끝에서 시작점 조정 (마지막 페이지 근처일 때)
  if (endPage - startPage + 1 < maxButtons) {
    startPage = Math.max(0, endPage - maxButtons + 1);
  }
  
  // 페이지 번호 배열 생성
  const pages = [];
  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }
  
  return pages;
};

/**
 * 페이지 정보 텍스트를 생성하는 함수
 * @param {number} currentPage - 현재 페이지 (0-based)
 * @param {number} pageSize - 페이지 크기
 * @param {number} totalCount - 전체 데이터 개수
 * @returns {string} "1 - 10 / 100" 형태의 문자열
 */
export const generatePageInfo = (currentPage, pageSize, totalCount) => {
  if (totalCount === 0) return '0 - 0 / 0';
  
  const startItem = currentPage * pageSize + 1;
  const endItem = Math.min((currentPage + 1) * pageSize, totalCount);
  
  return `${startItem} - ${endItem} / ${totalCount}`;
};

/**
 * 페이지네이션 상태를 초기화하는 함수
 * @param {number} pageSize - 페이지 크기 (기본: 10)
 * @returns {object} 초기 페이지네이션 상태
 */
export const createInitialPaginationState = (pageSize = 10) => ({
  pageIndex: 0,
  pageSize: pageSize,
});

/**
 * API 요청용 페이지네이션 파라미터를 생성하는 함수
 * @param {object} pagination - 페이지네이션 상태
 * @param {object} sorting - 정렬 상태 (optional)
 * @param {string} globalFilter - 검색 필터 (optional)
 * @returns {object} API 요청 파라미터
 */
export const createPaginationParams = (pagination, sorting = [], globalFilter = '') => {
  const params = {
    page: pagination.pageIndex,
    size: pagination.pageSize,
  };
  
  // 정렬 파라미터 추가
  if (sorting.length > 0) {
    const firstSort = sorting[0];
    params.sort = `${firstSort.id}:${firstSort.desc ? 'DESC' : 'ASC'}`;
  }
  
  // 검색 파라미터 추가
  if (globalFilter) {
    params.name = globalFilter;
  }
  
  return params;
};
