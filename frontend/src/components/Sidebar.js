import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ user }) => {
  const location = useLocation();

  const tenantLinks = [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/profile', label: 'Profile' },
    { to: '/payments', label: 'Payments' },
    { to: '/complaints', label: 'Complaints' },
    { to: '/notifications', label: 'Notifications' },
  ];

  const adminLinks = [
    { to: '/admin/dashboard', label: 'Dashboard' },
    { to: '/admin/tenants', label: 'Tenants' },
    { to: '/admin/rooms', label: 'Rooms' },
    { to: '/admin/bills', label: 'Bills' },
    { to: '/admin/payments', label: 'Payments' },
    { to: '/admin/complaints', label: 'Complaints' },
    { to: '/admin/expenses', label: 'Expenses' },
    { to: '/admin/reports', label: 'Reports' },
  ];

  const links = user?.role === 'admin' ? adminLinks : tenantLinks;

  return (
    <div className="bg-gray-800 text-white w-64 min-h-screen p-4">
      <h2 className="text-xl font-bold mb-6">PG Dashboard</h2>
      <nav>
        <ul>
          {links.map((link) => (
            <li key={link.to} className="mb-2">
              <Link
                to={link.to}
                className={`block py-2 px-4 rounded ${
                  location.pathname === link.to
                    ? 'bg-blue-600'
                    : 'hover:bg-gray-700'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-auto">
        <button className="w-full py-2 px-4 bg-red-600 hover:bg-red-700 rounded">
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
