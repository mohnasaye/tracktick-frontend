'use client';
import React, {useState} from 'react';
import {Icon} from '@iconify/react';
import DataTable from '../ui/DataTable';

// Example component showing how to reuse DataTable for different data types
const UsersTable = () => {
  const [users] = useState([
    {
      id: 1,
      name: 'Ahmed Ali',
      email: 'ahmed@example.com',
      role: 'admin',
      status: 'active',
      avatar: '/public/assets/images/avatar/avatar-1.png',
      created_at: '2024-01-15T10:30:00Z',
      last_login: '2024-01-20T14:25:00Z',
    },
    {
      id: 2,
      name: 'Sara Hassan',
      email: 'sara@example.com',
      role: 'user',
      status: 'inactive',
      avatar: '/public/assets/images/avatar/avatar-2.png',
      created_at: '2024-01-10T09:15:00Z',
      last_login: '2024-01-18T16:45:00Z',
    },
    // Add more sample data as needed
  ]);

  const [loading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(25);

  // Define columns for users table
  const columns = [
    {
      key: 'id',
      label: 'ID',
      width: '80px',
    },
    {
      key: 'name',
      label: 'User',
      render: (item) => (
        <div className="d-flex align-items-center gap-12">
          <div
            className="w-40 h-40 rounded-circle d-flex align-items-center justify-content-center"
            style={{backgroundColor: 'var(--primary-100)', color: 'var(--primary-600)'}}>
            <Icon icon="solar:user-bold" className="fs-18" />
          </div>
          <div>
            <h6 className="mb-4 fw-semibold" style={{color: 'var(--theme-text-primary)'}}>
              {item.name}
            </h6>
            <span className="fs-12" style={{color: 'var(--theme-text-secondary)'}}>
              {item.email}
            </span>
          </div>
        </div>
      ),
    },
    {
      key: 'role',
      label: 'Role',
      type: 'badge',
      badgeConfig: (role) => ({
        className: role === 'admin' ? 'bg-warning-100 text-warning-600' : 'bg-info-100 text-info-600',
        text: role.charAt(0).toUpperCase() + role.slice(1),
      }),
    },
    {
      key: 'status',
      label: 'Status',
      type: 'badge',
      badgeConfig: (status) => ({
        className: status === 'active' ? 'bg-success-100 text-success-600' : 'bg-danger-100 text-danger-600',
        text: status.charAt(0).toUpperCase() + status.slice(1),
      }),
    },
    {
      key: 'created_at',
      label: 'Joined',
      type: 'date',
    },
    {
      key: 'last_login',
      label: 'Last Login',
      render: (item) => (
        <span className="fs-14" style={{color: 'var(--theme-text-secondary)'}}>
          {new Date(item.last_login).toLocaleDateString()}
        </span>
      ),
    },
  ];

  // Define actions for users table
  const actions = [
    {
      icon: 'solar:pen-bold',
      title: 'Edit User',
      color: 'var(--primary-600)',
      onClick: (item) => {
        console.log('Edit user:', item);
      },
    },
    {
      icon: 'solar:shield-check-bold',
      title: 'Permissions',
      color: 'var(--warning-600)',
      onClick: (item) => {
        console.log('Manage permissions for:', item);
      },
    },
    {
      icon: 'solar:trash-bin-trash-bold',
      title: 'Delete User',
      color: 'var(--theme-danger-text)',
      onClick: (item) => {
        console.log('Delete user:', item);
      },
      disabled: (item) => item.role === 'admin', // Can't delete admin users
    },
  ];

  return (
    <DataTable
      title="Users Management"
      description="Manage all system users ({total} total)"
      data={users}
      columns={columns}
      loading={loading}
      totalCount={users.length}
      currentPage={currentPage}
      totalPages={Math.ceil(users.length / perPage)}
      perPage={perPage}
      onPageChange={setCurrentPage}
      onPerPageChange={(newPerPage) => {
        setPerPage(newPerPage);
        setCurrentPage(1);
      }}
      onRefresh={() => {
        console.log('Refreshing users...');
      }}
      showAddButton={true}
      addButtonText="Add New User"
      addButtonIcon="solar:user-plus-bold"
      onAddClick={() => {
        console.log('Add new user clicked');
      }}
      emptyStateIcon="solar:users-group-rounded-bold"
      emptyStateTitle="No users found"
      emptyStateDescription="Start by adding your first user"
      actions={actions}
      searchable={true}
      searchPlaceholder="Search users..."
      onSearch={(searchTerm) => {
        console.log('Search users:', searchTerm);
        // Implement search logic here
      }}
    />
  );
};

export default UsersTable;
