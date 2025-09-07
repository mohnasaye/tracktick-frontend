import React from 'react';
import {Icon} from '@iconify/react';

const ExportButton = ({data, filename = 'campaign-reports'}) => {
  const exportToCSV = () => {
    const headers = [
      'Campaign Name',
      'External ID',
      'Platform',
      'Traffic Source',
      'Traffic Source Status',
      'API Based',
      'Cost',
      'Cost Model',
      'Traffic Type',
      'Profit',
      'ROI',
      'CTR',
      'CR',
      'CPV',
      'CV',
      'EPV',
      'EPC',
      'AP',
      'eCPM',
      'eCPC',
      'eCPA',
      'Created At',
      'Last Updated',
    ];

    const csvContent = [
      headers.join(','),
      ...data.map((campaign) =>
        [
          `"${campaign.name || ''}"`,
          `"${campaign.external_id || ''}"`,
          `"${campaign.plan?.title || ''}"`,
          `"${campaign.traffic_source?.name || ''}"`,
          campaign.traffic_source?.is_enabled ? 'Enabled' : 'Disabled',
          campaign.traffic_source?.is_api_based ? 'Yes' : 'No',
          campaign.cost || 0,
          campaign.costModel || '',
          campaign.trafficType || '',
          campaign.metrics?.profit || 0,
          `${campaign.metrics?.roi || 0}%`,
          `${(campaign.metrics?.ctr || 0).toFixed(2)}%`,
          `${(campaign.metrics?.cr || 0).toFixed(2)}%`,
          campaign.metrics?.cpv || 0,
          campaign.metrics?.cv || 0,
          campaign.metrics?.epv || 0,
          campaign.metrics?.epc || 0,
          campaign.metrics?.ap || 0,
          campaign.metrics?.ecpm || 0,
          campaign.metrics?.ecpc || 0,
          campaign.metrics?.ecpa || 0,
          new Date(campaign.created_at).toISOString().split('T')[0],
          new Date(campaign.updated_at).toISOString().split('T')[0],
        ].join(',')
      ),
    ].join('\n');

    const blob = new Blob([csvContent], {type: 'text/csv;charset=utf-8;'});
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportToJSON = () => {
    const jsonContent = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonContent], {
      type: 'application/json;charset=utf-8;',
    });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}-${new Date().toISOString().split('T')[0]}.json`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportToExcel = () => {
    // Create Excel-like format using HTML table
    const table = document.createElement('table');

    // Create headers
    const headerRow = document.createElement('tr');
    const headers = ['Campaign Name', 'External ID', 'Platform', 'Traffic Source', 'Status', 'Cost', 'Profit', 'ROI', 'CTR', 'CR'];

    headers.forEach((header) => {
      const th = document.createElement('th');
      th.textContent = header;
      th.style.cssText = 'border: 1px solid #000; padding: 8px; background-color: #f0f0f0; font-weight: bold;';
      headerRow.appendChild(th);
    });
    table.appendChild(headerRow);

    // Create data rows
    data.forEach((campaign) => {
      const row = document.createElement('tr');
      const cells = [
        campaign.name || '',
        campaign.external_id || '',
        campaign.plan?.title || '',
        campaign.traffic_source?.name || '',
        campaign.traffic_source?.is_enabled ? 'Enabled' : 'Disabled',
        campaign.cost || 0,
        campaign.metrics?.profit || 0,
        `${campaign.metrics?.roi || 0}%`,
        `${(campaign.metrics?.ctr || 0).toFixed(2)}%`,
        `${(campaign.metrics?.cr || 0).toFixed(2)}%`,
      ];

      cells.forEach((cell) => {
        const td = document.createElement('td');
        td.textContent = cell;
        td.style.cssText = 'border: 1px solid #000; padding: 8px;';
        row.appendChild(td);
      });
      table.appendChild(row);
    });

    // Create HTML content
    const htmlContent = `
      <html>
        <head>
          <meta charset="utf-8">
          <title>Campaign Reports</title>
        </head>
        <body>
          ${table.outerHTML}
        </body>
      </html>
    `;

    const blob = new Blob([htmlContent], {type: 'application/vnd.ms-excel'});
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}-${new Date().toISOString().split('T')[0]}.xls`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="relative group">
      <button className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 px-4 py-2.5 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2">
        <Icon icon="material-symbols:download" className="text-lg" />
        Export
        <Icon icon="material-symbols:keyboard-arrow-down" className="text-sm" />
      </button>

      <div className="absolute right-0 top-full mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10 min-w-[180px]">
        <button
          onClick={exportToCSV}
          className="w-full text-left px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2 first:rounded-t-lg text-gray-700 dark:text-gray-300">
          <Icon icon="material-symbols:table-chart" className="text-lg text-green-600" />
          <span>Export as CSV</span>
        </button>
        <button
          onClick={exportToExcel}
          className="w-full text-left px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2 text-gray-700 dark:text-gray-300">
          <Icon icon="material-symbols:table-view" className="text-lg text-blue-600" />
          <span>Export as Excel</span>
        </button>
        <button
          onClick={exportToJSON}
          className="w-full text-left px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2 last:rounded-b-lg text-gray-700 dark:text-gray-300">
          <Icon icon="material-symbols:code" className="text-lg text-purple-600" />
          <span>Export as JSON</span>
        </button>
      </div>
    </div>
  );
};

export default ExportButton;
