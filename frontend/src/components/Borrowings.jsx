import { useState, useEffect } from 'react';
import API from '../utils/api';

const Borrowings = () => {
  const [borrowings, setBorrowings] = useState([]);

  useEffect(() => {
    fetchBorrowings();
  }, []);

  const fetchBorrowings = async () => {
    try {
      const res = await API.get('/borrowing/my');
      setBorrowings(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleReturn = async (id) => {
    try {
      await API.put(`/borrowing/${id}/return`);
      fetchBorrowings();
    } catch (err) {
      alert('Return failed');
    }
  };

  return (
    <div>
      <h2>My Borrowings</h2>
      <ul>
        {borrowings.map(borrowing => (
          <li key={borrowing._id}>
            {borrowing.item.name} - Issued: {new Date(borrowing.issuedDate).toLocaleDateString()}
            {borrowing.status === 'borrowed' && <button onClick={() => handleReturn(borrowing._id)}>Return</button>}
            {borrowing.status === 'returned' && <span> Returned: {new Date(borrowing.returnDate).toLocaleDateString()}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Borrowings;