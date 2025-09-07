import React from 'react';
import { Icon } from '@iconify/react';
import Link from 'next/link';

const TailwindBreadcrumb = ({ title, breadcrumbs = [] }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        {/* Title */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
        </div>

        {/* Breadcrumb Navigation */}
        <nav className="flex" aria-label="Breadcrumb">
          <ol className="inline-flex items-center space-x-1 md:space-x-3">
            <li className="inline-flex items-center">
              <Link
                href="/dashboard"
                className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
              >
                <Icon icon="material-symbols:home" className="w-4 h-4 mr-2" />
                Dashboard
              </Link>
            </li>

            {breadcrumbs.map((crumb, index) => (
              <li key={index}>
                <div className="flex items-center">
                  <Icon
                    icon="material-symbols:chevron-right"
                    className="w-4 h-4 text-gray-400 mx-1"
                  />
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="ml-1 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors md:ml-2"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="ml-1 text-sm font-medium text-gray-500 md:ml-2">
                      {crumb.label}
                    </span>
                  )}
                </div>
              </li>
            ))}

            <li>
              <div className="flex items-center">
                <Icon
                  icon="material-symbols:chevron-right"
                  className="w-4 h-4 text-gray-400 mx-1"
                />
                <span className="ml-1 text-sm font-medium text-gray-500 md:ml-2">
                  {title}
                </span>
              </div>
            </li>
          </ol>
        </nav>
      </div>
    </div>
  );
};

export default TailwindBreadcrumb;
