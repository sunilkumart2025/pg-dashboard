import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { getUserProfile, getBills, getNotifications } from '../services/api';

const UserDashboard = () => {
  const [user, setUser] = useState(null);
  const [bills, setBills] = useState([]);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const userData = await getUserProfile();
        setUser(userData);
        const billsData = await getBills();
        setBills(billsData);
        const notificationsData = await getNotifications();
        setNotifications(notificationsData);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);

  const pendingBills = bills.filter(bill => bill.status === 'pending');

  return (
    <div className="flex">
      <Sidebar user={user} />
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-6">Welcome, {user?.name}</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-2">Room Details</h2>
            <p>Room: {user?.room?.roomNumber || 'Not assigned'}</p>
            <p>Type: {user?.room?.type}</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-2">Pending Bills</h2>
            <p className="text-2xl font-bold text-red-600">{pendingBills.length}</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-2">Notifications</h2>
            <p className="text-2xl font-bold text-blue-600">
              {notifications.filter(n => !n.isRead).length}
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Recent Bills</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full table-auto">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-4 py-2 text-left">Month</th>
                  <th className="px-4 py-2 text-left">Total</th>
                  <th className="px-4 py-2 text-left">Status</th>
                  <th className="px-4 py-2 text-left">Due Date</th>
                </tr>
              </thead>
              <tbody>
                {bills.slice(0, 5).map((bill) => (
                  <tr key={bill._id} className="border-t">
                    <td className="px-4 py-2">{bill.month}</td>
                    <td className="px-4 py-2">₹{bill.total}</td>
                    <td className="px-4 py-2">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        bill.status === 'paid' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {bill.status}
                      </span>
                    </td>
                    <td className="px-4 py-2">{new Date(bill.dueDate).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
