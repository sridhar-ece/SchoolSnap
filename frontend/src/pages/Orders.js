import React, { useState, useEffect } from 'react';
import { getOrders } from '../services/orderService';
import './Orders.css';

function Orders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const data = await getOrders('');
        setOrders(data);
      } catch (err) {
        setError(err.message);
      }
    };
    loadOrders();
  }, []);

  return (
    <div className="orders-container">
      <h2>All Orders</h2>
      {error && <div className="error-message">{error}</div>}
      <table className="orders-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>School</th>
            <th>Package</th>
            <th>Status</th>
            <th>Payment</th>
            <th>Photo Number</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order._id}>
              <td>{order.student?.name || 'N/A'}</td>
              <td>{order.student?.school?.name || 'N/A'}</td>
              <td>{order.package?.name || order.student?.packageName || 'N/A'}</td>
              <td>{order.status}</td>
              <td>{order.paymentStatus}</td>
              <td>{order.photoNumber || 'Not assigned'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Orders;
