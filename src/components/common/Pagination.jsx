import { generatePageNumbers, generatePageInfo } from '../../utils/pagination';

const Pagination = ({ 
  table, 
  totalCount,
  pageSizeOptions = [5, 10, 20, 50] 
}) => {
  const currentPage = table.getState().pagination.pageIndex;
  const pageSize = table.getState().pagination.pageSize;
  const totalPages = table.getPageCount();
  const pageNumbers = generatePageNumbers(currentPage, totalPages);
  const pageInfo = generatePageInfo(currentPage, pageSize, totalCount);

  return (
    <div className="pagination">
      {/* 페이지 정보 */}
      <div className="pagination-info">
        <span>{pageInfo}</span>
      </div>
      
      {/* 페이지 버튼들 */}
      <div className="pagination-buttons">
        {/* 처음 버튼 */}
        <button
          className="page-button"
          onClick={() => table.setPageIndex(0)}
          disabled={!table.getCanPreviousPage()}
        >
          처음
        </button>
        
        {/* 이전 버튼 */}
        <button
          className="page-button"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          이전
        </button>
        
        {/* 페이지 번호 버튼들 */}
        <div className="page-numbers">
          {pageNumbers.map((pageIndex) => (
            <button
              key={pageIndex}
              className={`page-number ${pageIndex === currentPage ? 'active' : ''}`}
              onClick={() => table.setPageIndex(pageIndex)}
            >
              {pageIndex + 1}
            </button>
          ))}
        </div>
        
        {/* 다음 버튼 */}
        <button
          className="page-button"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          다음
        </button>
        
        {/* 마지막 버튼 */}
        <button
          className="page-button"
          onClick={() => table.setPageIndex(totalPages - 1)}
          disabled={!table.getCanNextPage()}
        >
          마지막
        </button>

        {/* 페이지 크기 선택 */}
        <div className="page-size-control">
          <select
            value={pageSize}
            onChange={(e) => table.setPageSize(Number(e.target.value))}
            className="page-size-select"
          >
            {pageSizeOptions.map((size) => (
              <option key={size} value={size}>
                {size}개씩
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default Pagination;
