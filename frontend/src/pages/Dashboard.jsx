import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../utils/api';
import InventoryList from '../components/InventoryList';
import AddItem from '../components/AddItem';
import Borrowings from '../components/Borrowings';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('inventory');
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
    } else {
      const userData = JSON.parse(localStorage.getItem('user'));
      setUser(userData);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (!user) return <div>Loading...</div>;

  return (
    <div className="dashboard">
      <header>
        <h1>Sports Inventory Management</h1>
        <div>
          <span>Welcome, {user.name} ({user.role})</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>
      <nav>
        <button onClick={() => setActiveTab('inventory')}>Inventory</button>
        {(user.role === 'admin' || user.role === 'teacher') && <button onClick={() => setActiveTab('add')}>Add Item</button>}
        <button onClick={() => setActiveTab('borrowings')}>My Borrowings</button>
      </nav>
      <main>
        {activeTab === 'inventory' && <InventoryList user={user} />}
        {activeTab === 'add' && <AddItem />}
        {activeTab === 'borrowings' && <Borrowings />}
      </main>
    </div>
  );
};

export default Dashboard;