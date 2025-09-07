'use client';
import React from 'react';
import {Icon} from '@iconify/react';

const Pagination = ({currentPage = 1, totalPages = 1, totalCount = 0, perPage = 25, onPageChange, showInfo = true, className = ''}) => {
  // Generate pagination numbers
  const getPaginationNumbers = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    // If we have very few pages, just show all
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        range.push(i);
      }
      return range;
    }

    // Calculate range around current page
    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      range.push(i);
    }

    // Add first page and dots if needed
    if (currentPage - delta > 2) {
      rangeWithDots.push(1, '...');
    } else {
      rangeWithDots.push(1);
    }

    // Add the calculated range
    rangeWithDots.push(...range);

    // Add last page and dots if needed
    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push('...', totalPages);
    } else if (totalPages > 1) {
      rangeWithDots.push(totalPages);
    }

    return rangeWithDots;
  };

  const handlePageChange = (page) => {
    if (page !== currentPage && page >= 1 && page <= totalPages && onPageChange) {
      onPageChange(page);
    }
  };

  const startEntry = (currentPage - 1) * perPage + 1;
  const endEntry = Math.min(currentPage * perPage, totalCount);

  return (
    <div className={`d-flex align-items-center justify-content-between mt-32 pagination-container ${className}`}>
      {showInfo && (
        <div className="fs-14" style={{color: 'var(--theme-text-secondary)'}}>
          Showing {startEntry} to {endEntry} of {totalCount} entries
        </div>
      )}

      <nav aria-label="Data pagination">
        <ul className="pagination mb-0">
          {/* Previous button */}
          <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
            <button
              className="page-link pagination-button"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              style={{
                backgroundColor: 'var(--theme-button-secondary-bg)',
                color: 'var(--theme-button-secondary-text)',
                borderColor: 'var(--theme-button-secondary-border)',
              }}
              onMouseEnter={(e) => currentPage > 1 && (e.target.style.backgroundColor = 'var(--theme-button-secondary-hover)')}
              onMouseLeave={(e) => (e.target.style.backgroundColor = 'var(--theme-button-secondary-bg)')}>
              <Icon icon="solar:alt-arrow-left-bold" />
            </button>
          </li>

          {/* Page numbers */}
          {getPaginationNumbers().map((page, index) => (
            <li key={index} className={`page-item ${page === currentPage ? 'active' : page === '...' ? 'disabled' : ''}`}>
              {page === '...' ? (
                <span
                  className="page-link"
                  style={{
                    backgroundColor: 'var(--theme-button-secondary-bg)',
                    color: 'var(--theme-button-secondary-text)',
                    borderColor: 'var(--theme-button-secondary-border)',
                  }}>
                  ...
                </span>
              ) : (
                <button
                  className="page-link pagination-button"
                  onClick={() => handlePageChange(page)}
                  style={{
                    backgroundColor: page === currentPage ? 'var(--theme-button-primary-bg)' : 'var(--theme-button-secondary-bg)',
                    color: page === currentPage ? 'var(--theme-button-primary-text)' : 'var(--theme-button-secondary-text)',
                    borderColor: page === currentPage ? 'var(--theme-button-primary-border)' : 'var(--theme-button-secondary-border)',
                  }}
                  onMouseEnter={(e) => {
                    if (page !== currentPage) {
                      e.target.style.backgroundColor = 'var(--theme-button-secondary-hover)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = page === currentPage ? 'var(--theme-button-primary-bg)' : 'var(--theme-button-secondary-bg)';
                  }}>
                  {page}
                </button>
              )}
            </li>
          ))}

          {/* Next button */}
          <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
            <button
              className="page-link pagination-button"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              style={{
                backgroundColor: 'var(--theme-button-secondary-bg)',
                color: 'var(--theme-button-secondary-text)',
                borderColor: 'var(--theme-button-secondary-border)',
              }}
              onMouseEnter={(e) => currentPage < totalPages && (e.target.style.backgroundColor = 'var(--theme-button-secondary-hover)')}
              onMouseLeave={(e) => (e.target.style.backgroundColor = 'var(--theme-button-secondary-bg)')}>
              <Icon icon="solar:alt-arrow-right-bold" />
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Pagination;
