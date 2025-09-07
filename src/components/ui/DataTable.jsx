'use client';
import React, {useState, useEffect} from 'react';
import {Icon} from '@iconify/react';
import ProgressBar, {StatusBadge, PerformanceBadge, AccountBadge} from './ProgressBar';

const DataTable = ({
  title,
  description,
  data = [],
  columns = [],
  loading = false,
  totalCount = 0,
  currentPage = 1,
  totalPages = 1,
  perPage = 25,
  onPageChange,
  onPerPageChange,
  onRefresh,
  showAddButton = false,
  addButtonText = 'Add New',
  addButtonIcon = 'solar:add-circle-bold',
  onAddClick,
  emptyStateIcon = 'solar:inbox-bold-duotone',
  emptyStateTitle = 'No data found',
  emptyStateDescription = 'Start by adding your first item',
  actions = [],
  searchable = false,
  searchValue = '',
  onSearch,
  searchPlaceholder = 'Search...',
  className = '',
  cardClassName = '',
  tableClassName = '',
  extraButtons = null,
  // Campaign filter props
  campaignFilter = false,
  campaigns = [],
  selectedCampaignId = '',
  onCampaignFilterChange,
  campaignsLoading = false,
  // Platform filter props
  platformFilter = false,
  platforms = [],
  selectedPlatformId = '',
  onPlatformFilterChange,
  platformsLoading = false,
}) => {
  const [searchTerm, setSearchTerm] = useState(searchValue || '');

  useEffect(() => {
    setSearchTerm(searchValue || '');
  }, [searchValue]);

  const handleSearch = (value) => {
    setSearchTerm(value);
    if (onSearch) {
      onSearch(value);
    }
  };

  const renderCellContent = (item, column) => {
    if (column.render) {
      return column.render(item, item[column.key]);
    }

    if (column.type === 'badge') {
      const badgeConfig = column.badgeConfig?.(item[column.key], item) || {};
      return (
        <span className={`badge radius-4 px-8 py-4 ${badgeConfig.className || ''}`} style={badgeConfig.style || {}}>
          {badgeConfig.text || item[column.key]}
        </span>
      );
    }

    if (column.type === 'status') {
      return <StatusBadge status={item[column.key]} customConfig={column.statusConfig} />;
    }

    if (column.type === 'performance') {
      return <PerformanceBadge performance={item[column.key]} customConfig={column.performanceConfig} />;
    }

    if (column.type === 'account') {
      return <AccountBadge account={item[column.key]} customConfig={column.accountConfig} />;
    }

    if (column.type === 'progress') {
      return (
        <ProgressBar
          current={item[column.key]}
          total={item[column.totalKey] || 100}
          format={column.format || 'number'}
          currency={column.currency || '$'}
          showLabels={column.showLabels !== false}
          showPercentage={column.showPercentage !== false}
          colorConfig={column.colorConfig}
        />
      );
    }

    if (column.type === 'currency') {
      const currencySymbols = {
        usd: '$',
        eur: '€',
        gbp: '£',
      };
      const currency = item[column.currencyKey] || 'usd';
      const symbol = currencySymbols[currency.toLowerCase()] || '$';
      return `${symbol}${item[column.key]}`;
    }

    if (column.type === 'date') {
      return new Date(item[column.key]).toLocaleDateString();
    }

    if (column.type === 'link') {
      return (
        <a
          href={item[column.hrefKey] || '#'}
          target={column.target || '_blank'}
          rel="noopener noreferrer"
          className="text-decoration-none"
          style={{color: 'var(--primary-600)'}}>
          {column.icon && <Icon icon={column.icon} className="me-4" />}
          {column.linkText || item[column.key]}
        </a>
      );
    }

    return item[column.key];
  };

  const renderActions = (item) => {
    if (!actions || actions.length === 0) return null;

    return (
      <div className="flex items-center gap-2">
        {actions.map((action, index) => {
          // Default color configurations
          const defaultColorConfig = {
            edit: 'text-gray-600 hover:text-blue-600 hover:bg-blue-50 dark:text-gray-400 dark:hover:text-blue-400 dark:hover:bg-blue-900/20',
            delete: 'text-gray-600 hover:text-red-600 hover:bg-red-50 dark:text-gray-400 dark:hover:text-red-400 dark:hover:bg-red-900/20',
            view: 'text-gray-600 hover:text-green-600 hover:bg-green-50 dark:text-gray-400 dark:hover:text-green-400 dark:hover:bg-green-900/20',
            export: 'text-gray-600 hover:text-green-600 hover:bg-green-50 dark:text-gray-400 dark:hover:text-green-400 dark:hover:bg-green-900/20',
            more: 'text-gray-600 hover:text-purple-600 hover:bg-purple-50 dark:text-gray-400 dark:hover:text-purple-400 dark:hover:bg-purple-900/20',
            connect: '',
          };

          // Use custom config if provided, otherwise use default
          const actionColor =
            action.customConfig?.[action.colorType]?.className || (action.colorType ? defaultColorConfig[action.colorType] : defaultColorConfig.edit);

          // Check if action is disabled or loading
          const isDisabled = action.disabled?.(item);
          const isLoading = action.loading?.(item);
          const iconToShow = isLoading ? 'material-symbols:sync' : action.customConfig?.[action.colorType]?.icon || action.icon;

          return (
            <button
              key={index}
              className={`p-2 rounded-lg transition-colors ${actionColor} ${
                isDisabled || isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
              }`}
              title={typeof action.title === 'function' ? action.title(item) : action.title}
              aria-label={typeof action.title === 'function' ? action.title(item) : action.title}
              aria-disabled={isDisabled || isLoading}
              onClick={() => !isDisabled && !isLoading && action.onClick?.(item)}
              disabled={isDisabled || isLoading}>
              <Icon icon={iconToShow} className={`text-lg ${isLoading ? 'animate-spin' : ''}`} aria-hidden="true" />
            </button>
          );
        })}
      </div>
    );
  };

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-6 ${cardClassName}`}>
      {/* Header Section */}
      <div className={`flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8`}>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h1>
          {description && <p className="text-gray-600 dark:text-gray-400 mt-1">{description.replace('{total}', totalCount)}</p>}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search Input */}
          {searchable && (
            <div className="relative">
              <Icon
                icon="material-symbols:search"
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 text-xl"
              />
              <input
                type="text"
                placeholder={searchPlaceholder}
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10 pr-4 py-2.5 w-full sm:w-64 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
              />
            </div>
          )}

          {/* Campaign Filter Dropdown */}
          {campaignFilter && (
            <div className="relative">
              <select
                value={selectedCampaignId}
                onChange={(e) => onCampaignFilterChange?.(e.target.value)}
                disabled={campaignsLoading}
                className="appearance-none bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2.5 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 cursor-pointer text-gray-900 dark:text-white disabled:opacity-50 disabled:cursor-not-allowed min-w-[180px]">
                <option value="">All Campaigns</option>
                {campaigns.map((campaign) => (
                  <option key={campaign.id} value={campaign.id}>
                    {campaign.name}
                  </option>
                ))}
              </select>
              <Icon
                icon="material-symbols:keyboard-arrow-down"
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 pointer-events-none"
              />
              {campaignsLoading && (
                <div className="absolute right-8 top-1/2 transform -translate-y-1/2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                </div>
              )}
            </div>
          )}

          {/* Platform Filter Dropdown */}
          {platformFilter && (
            <div className="relative">
              <select
                value={selectedPlatformId}
                onChange={(e) => onPlatformFilterChange?.(e.target.value)}
                disabled={platformsLoading}
                className="appearance-none bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2.5 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 cursor-pointer text-gray-900 dark:text-white disabled:opacity-50 disabled:cursor-not-allowed min-w-[180px]">
                <option value="">All Platforms</option>
                {platforms?.map((platform) => (
                  <option key={platform.id} value={platform.id}>
                    {platform.title || platform.name || platform.label}
                  </option>
                ))}
              </select>
              <Icon
                icon="material-symbols:keyboard-arrow-down"
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 pointer-events-none"
              />
              {platformsLoading && (
                <div className="absolute right-8 top-1/2 transform -translate-y-1/2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                </div>
              )}
            </div>
          )}

          {/* Per Page Selector */}
          <div className="relative">
            <select
              value={perPage}
              onChange={(e) => onPerPageChange?.(Number(e.target.value))}
              className="appearance-none bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2.5 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 cursor-pointer text-gray-900 dark:text-white">
              <option value={10}>10 per page</option>
              <option value={25}>25 per page</option>
              <option value={50}>50 per page</option>
              <option value={100}>100 per page</option>
            </select>
            <Icon
              icon="material-symbols:keyboard-arrow-down"
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 pointer-events-none"
            />
          </div>

          {/* Refresh Button */}
          <button
            onClick={onRefresh}
            disabled={loading}
            className="p-2.5 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200">
            <Icon icon="material-symbols:refresh" className={`text-lg ${loading ? 'animate-spin' : ''}`} />
          </button>

          {/* Extra Buttons */}
          {extraButtons}

          {/* Add Button */}
          {showAddButton && (
            <button
              onClick={onAddClick}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 whitespace-nowrap">
              <Icon icon={addButtonIcon} className="text-lg" />
              {addButtonText}
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-600">
              {columns.map((column, index) => (
                <th
                  key={index}
                  className="text-left py-4 px-4 font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors cursor-pointer"
                  style={{
                    width: column.width,
                    minWidth: column.minWidth,
                  }}>
                  <div className="flex items-center gap-2">
                    {column.label}
                    {column.sortable && <Icon icon="material-symbols:swap-vert" className="text-gray-400 dark:text-gray-500 text-sm" />}
                  </div>
                </th>
              ))}
              {actions && actions.length > 0 && <th className="text-left py-4 px-4 font-semibold text-gray-700 dark:text-gray-300">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={columns.length + (actions?.length > 0 ? 1 : 0)} className="text-center py-16">
                  <div className="flex items-center justify-center gap-3">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                    <span className="text-gray-600 dark:text-gray-400">Loading...</span>
                  </div>
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (actions?.length > 0 ? 1 : 0)} className="text-center py-16">
                  <div className="flex flex-col items-center justify-center">
                    <div className="w-20 h-20 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-6">
                      <Icon icon={emptyStateIcon} className="text-gray-400 dark:text-gray-500 text-4xl" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{emptyStateTitle}</h3>
                    <p className="text-gray-500 dark:text-gray-400 mb-8 text-center max-w-md">{emptyStateDescription}</p>
                    {showAddButton && (
                      <button
                        onClick={onAddClick}
                        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                        <Icon icon={addButtonIcon} className="text-lg" />
                        {addButtonText}
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ) : (
              data.map((item, index) => (
                <tr
                  key={item.id || index}
                  className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  {columns.map((column, columnIndex) => (
                    <td key={columnIndex} className="py-4 px-4">
                      {renderCellContent(item, column)}
                    </td>
                  ))}
                  {actions && actions.length > 0 && <td className="py-4 px-4">{renderActions(item)}</td>}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200 dark:border-gray-600">
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <span>
              Showing {(currentPage - 1) * perPage + 1} to {Math.min(currentPage * perPage, totalCount)} of {totalCount} results
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onPageChange?.(1)}
              disabled={currentPage === 1}
              className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed">
              <Icon icon="material-symbols:first-page" className="text-lg" />
            </button>
            <button
              onClick={() => onPageChange?.(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed">
              <Icon icon="material-symbols:chevron-left" className="text-lg" />
            </button>

            <div className="flex items-center gap-1">
              {Array.from({length: Math.min(totalPages, 5)}, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }

                return (
                  <button
                    key={pageNum}
                    onClick={() => onPageChange?.(pageNum)}
                    className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                      pageNum === currentPage ? 'bg-blue-600 text-white' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}>
                    {pageNum}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => onPageChange?.(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed">
              <Icon icon="material-symbols:chevron-right" className="text-lg" />
            </button>
            <button
              onClick={() => onPageChange?.(totalPages)}
              disabled={currentPage === totalPages}
              className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed">
              <Icon icon="material-symbols:last-page" className="text-lg" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable;
