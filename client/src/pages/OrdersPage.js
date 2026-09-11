import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/orders', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(response.data);
    } catch (err) {
      setError('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status) => {
    return `order-status status-${status}`;
  };

  return (
    <div className="container">
      <h1 style={{ marginBottom: '2rem', color: '#6F4E37' }}>My Orders</h1>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <p>Loading orders...</p>
      ) : orders.length === 0 ? (
        <div className="card">
          <p>You haven't placed any orders yet.</p>
          <Link to="/" style={{ color: '#6F4E37' }}>Start shopping now!</Link>
        </div>
      ) : (
        <div>
          {orders.map(order => (
            <Link to={`/orders/${order.id}`} key={order.id} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="card" style={{ cursor: 'pointer', transition: 'transform 0.2s' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h3 style={{ marginBottom: '0.5rem' }}>Order #{order.id}</h3>
                    <p style={{ color: '#666', marginBottom: '0.5rem' }}>
                      {new Date(order.created_at).toLocaleDateString()} at {new Date(order.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                    <p style={{ marginBottom: '0.5rem' }}>
                      <strong>Total:</strong> ${order.total_price}
                    </p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div className={getStatusClass(order.status)}>
                      {order.status.replace('_', ' ').toUpperCase()}
                    </div>
                  </div>
                </div>
                {order.notes && (
                  <p style={{ marginTop: '1rem', fontStyle: 'italic', color: '#666' }}>
                    Notes: {order.notes}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrdersPage;
