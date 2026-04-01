import { useState, useEffect } from 'react';
import API from '../utils/api';

const InventoryList = ({ user }) => {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const res = await API.get('/inventory');
      setItems(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSearch = async (e) => {
    setSearch(e.target.value);
    if (e.target.value) {
      const res = await API.get(`/inventory/search?q=${e.target.value}`);
      setItems(res.data);
    } else {
      fetchItems();
    }
  };

  const handleBorrow = async (id) => {
    try {
      await API.post('/borrowing', { itemId: id });
      fetchItems();
    } catch (err) {
      alert('Borrow failed');
    }
  };

  return (
    <div>
      <h2>Inventory</h2>
      <input type="text" placeholder="Search by name" value={search} onChange={handleSearch} />
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map(item => (
            <tr key={item._id}>
              <td>{item.name}</td>
              <td>{item.description}</td>
              <td>{item.status}</td>
              <td>
                {item.status === 'available' && <button onClick={() => handleBorrow(item._id)}>Borrow</button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default InventoryList;