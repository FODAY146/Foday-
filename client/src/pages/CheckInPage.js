import React, { useState, useEffect } from 'react';
import axios from 'axios';

function CheckInPage() {
  const [checkInType, setCheckInType] = useState('arrival');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [orderId, setOrderId] = useState('');
  const [orders, setOrders] = useState([]);
  const [checkIns, setCheckIns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token');
      const [ordersRes, checkInsRes] = await Promise.all([
        axios.get('/api/orders', { headers: { Authorization: `Bearer ${token}` } }),
        axios.get('/api/check-ins', { headers: { Authorization: `Bearer ${token}` } })
      ]);
      setOrders(ordersRes.data);
      setCheckIns(checkInsRes.data);
    } catch (err) {
      setError('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setSuccess('');

    try {
      const token = localStorage.getItem('token');
      await axios.post('/api/check-ins', {
        checkInType,
        location,
        notes,
        orderId: orderId ? parseInt(orderId) : null
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setSuccess(`Check-in recorded: ${checkInType}`);
      setLocation('');
      setNotes('');
      setOrderId('');
      
      // Refresh check-ins
      setTimeout(() => {
        fetchData();
        setSuccess('');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to record check-in');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="container"><p>Loading...</p></div>;

  return (
    <div className="container">
      <h1 style={{ marginBottom: '2rem', color: '#6F4E37' }}>Check In</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        {/* Check-In Form */}
        <div className="card">
          <h2 style={{ marginBottom: '1.5rem', color: '#6F4E37' }}>Record Check-In</h2>

          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Check-In Type</label>
              <select
                value={checkInType}
                onChange={(e) => setCheckInType(e.target.value)}
                required
              >
                <option value="arrival">Arrival</option>
                <option value="pickup">Pickup</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            <div className="form-group">
              <label>Location (Optional)</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="E.g., Counter, Drive-thru"
              />
            </div>

            <div className="form-group">
              <label>Associated Order (Optional)</label>
              <select
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
              >
                <option value="">Select an order</option>
                {orders.map(order => (
                  <option key={order.id} value={order.id}>
                    Order #{order.id} - {order.status}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Notes (Optional)</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any additional notes..."
                style={{ height: '80px' }}
              />
            </div>

            <button type="submit" disabled={submitting} style={{ width: '100%' }}>
              {submitting ? 'Recording...' : 'Record Check-In'}
            </button>
          </form>
        </div>

        {/* Check-In History */}
        <div className="card">
          <h2 style={{ marginBottom: '1.5rem', color: '#6F4E37' }}>Check-In History</h2>

          {checkIns.length === 0 ? (
            <p>No check-ins recorded yet.</p>
          ) : (
            <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
              {checkIns.slice(0, 10).map(checkIn => (
                <div key={checkIn.id} style={{ borderBottom: '1px solid #eee', paddingBottom: '1rem', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <div>
                      <strong style={{ textTransform: 'capitalize' }}>{checkIn.check_in_type}</strong>
                      <p style={{ fontSize: '12px', color: '#666', margin: '0.25rem 0' }}>
                        {new Date(checkIn.check_in_time).toLocaleDateString()} at {new Date(checkIn.check_in_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                      {checkIn.location && (
                        <p style={{ fontSize: '14px', margin: '0.25rem 0' }}>📍 {checkIn.location}</p>
                      )}
                      {checkIn.order_id && (
                        <p style={{ fontSize: '12px', color: '#666', margin: '0.25rem 0' }}>
                          Order #{checkIn.order_id}
                        </p>
                      )}
                      {checkIn.notes && (
                        <p style={{ fontSize: '12px', color: '#999', fontStyle: 'italic', margin: '0.25rem 0' }}>
                          {checkIn.notes}
                        </p>
                      )}
                    </div>
                    {checkIn.order_status && (
                      <span className={`order-status status-${checkIn.order_status}`} style={{ fontSize: '10px' }}>
                        {checkIn.order_status.toUpperCase()}
                      </span>
                    )}
                  </div>
                </div>
              ))}
              {checkIns.length > 10 && (
                <p style={{ textAlign: 'center', color: '#999', marginTop: '1rem' }}>
                  ... and {checkIns.length - 10} more check-ins
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CheckInPage;
