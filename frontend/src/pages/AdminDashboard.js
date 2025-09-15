import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { getAllUsers, getAllRooms, getAllBills, getAllPayments, getIncomeExpenseReport } from '../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalTenants: 0,
    totalRooms: 0,
    occupiedRooms: 0,
    pendingPayments: 0,
    totalIncome: 0,
    totalExpenses: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [users, rooms, bills, payments, report] = await Promise.all([
          getAllUsers(),
          getAllRooms(),
          getAllBills(),
          getAllPayments(),
          getIncomeExpenseReport(),
        ]);

        setStats({
          totalTenants: users.filter(u => u.role === 'tenant').length,
          totalRooms: rooms.length,
          occupiedRooms: rooms.filter(r => r.status === 'occupied').length,
          pendingPayments: bills.filter(b => b.status === 'pending').length,
          totalIncome: report.totalIncome,
          totalExpenses: report.totalExpenses,
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="flex">
      <Sidebar user={{ role: 'admin' }} />
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-2">Total Tenants</h2>
            <p className="text-2xl font-bold text-blue-600">{stats.totalTenants}</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-2">Rooms</h2>
            <p className="text-lg">Total: {stats.totalRooms}</p>
            <p className="text-lg">Occupied: {stats.occupiedRooms}</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-2">Pending Payments</h2>
            <p className="text-2xl font-bold text-red-600">{stats.pendingPayments}</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-2">Total Income</h2>
            <p className="text-2xl font-bold text-green-600">₹{stats.totalIncome}</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-2">Total Expenses</h2>
            <p className="text-2xl font-bold text-red-600">₹{stats.totalExpenses}</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-2">Net Profit</h2>
            <p className="text-2xl font-bold text-green-600">₹{stats.totalIncome - stats.totalExpenses}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <button className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">
              Add New Tenant
            </button>
            <button className="bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600">
              Generate Bills
            </button>
            <button className="bg-yellow-500 text-white py-2 px-4 rounded hover:bg-yellow-600">
              View Reports
            </button>
            <button className="bg-purple-500 text-white py-2 px-4 rounded hover:bg-purple-600">
              Export Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
