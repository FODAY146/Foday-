import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

function OrderDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchOrderDetails();
  }, [id]);

  const fetchOrderDetails = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`/api/orders/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrder(response.data.order);
      setItems(response.data.items);
    } catch (err) {
      setError('Failed to load order details');
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status) => {
    return `order-status status-${status}`;
  };

  if (loading) return <div className="container"><p>Loading...</p></div>;
  if (error) return <div className="container"><div className="alert alert-error">{error}</div></div>;
  if (!order) return <div className="container"><p>Order not found</p></div>;

  return (
    <div className="container">
      <button onClick={() => navigate('/orders')} style={{ marginBottom: '1rem' }}>← Back to Orders</button>

      <div className="card">
        <h2 style={{ marginBottom: '1.5rem', color: '#6F4E37' }}>Order #{order.id}</h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
          <div>
            <p><strong>Order Date:</strong> {new Date(order.created_at).toLocaleDateString()} at {new Date(order.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
            <p><strong>Status:</strong> <div className={getStatusClass(order.status)} style={{ display: 'inline-block' }}>{order.status.replace('_', ' ').toUpperCase()}</div></p>
          </div>
          <div>
            <p><strong>Total Price:</strong> ${order.total_price}</p>
            {order.notes && <p><strong>Notes:</strong> {order.notes}</p>}
          </div>
        </div>

        <h3 style={{ marginTop: '2rem', marginBottom: '1rem', color: '#6F4E37' }}>Order Items</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #6F4E37' }}>
                <th style={{ textAlign: 'left', padding: '0.75rem' }}>Product</th>
                <th style={{ textAlign: 'left', padding: '0.75rem' }}>Category</th>
                <th style={{ textAlign: 'center', padding: '0.75rem' }}>Quantity</th>
                <th style={{ textAlign: 'right', padding: '0.75rem' }}>Unit Price</th>
                <th style={{ textAlign: 'right', padding: '0.75rem' }}>Total</th>
              </tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '0.75rem' }}>{item.name}</td>
                  <td style={{ padding: '0.75rem' }}><span className="product-category">{item.category}</span></td>
                  <td style={{ textAlign: 'center', padding: '0.75rem' }}>{item.quantity}</td>
                  <td style={{ textAlign: 'right', padding: '0.75rem' }}>${item.price}</td>
                  <td style={{ textAlign: 'right', padding: '0.75rem', fontWeight: 'bold' }}>${(item.price * item.quantity).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {items[0]?.customization && (
          <div style={{ marginTop: '1.5rem', padding: '1rem', backgroundColor: '#f9f9f9', borderRadius: '4px' }}>
            <strong>Customizations:</strong>
            <p>{items[0].customization}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default OrderDetailsPage;
