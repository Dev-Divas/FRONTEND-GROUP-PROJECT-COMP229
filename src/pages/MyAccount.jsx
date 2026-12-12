import { useState, useEffect } from 'react';
import { useAuth } from '../components/AuthContext';
import './MyAccount.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

function MyAccount() {
  const { user, logout, token, canManageProducts } = useAuth();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;

    const fetchOrders = async () => {
      try {
        const response = await fetch(`${API_URL}/orders/mine`, {
          headers: {
            Authorization: `Bearer ${token || localStorage.getItem('refetch_token')}`,
          },
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || 'Unable to retrieve orders.');
        }

        if (!ignore) {
          setOrders(result.data || result.orders || []);
        }
      } catch (err) {
        if (!ignore) {
          setOrders([]);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchOrders();

    return () => {
      ignore = true;
    };
  }, [token]);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString();
  };

  return (
    <main className="my-account-page">

      <section className="account-header">
        <div>
          <h1>My Account</h1>
          <p>Welcome Back, {user?.username || user?.name || 'User'}!</p>
        </div>

        <div>
          {canManageProducts && (
            <a href="/manage-products" className="add-product-button">
              + ADD PRODUCT
            </a>
          )}

          <button
            type="button"
            className="add-product-button"
            onClick={logout}
          >
            LOGOUT
          </button>
        </div>
      </section>



      {/* My Orders */}
      <section className="my-orders-section">
        <h2>My Orders</h2>

        <p>View the products you have purchased.</p>

        {loading ? (
          <div className="orders-empty">
            <p>Loading your orders...</p>
          </div>
        ) : error ? (
          <div className="orders-empty">
            <p>{error}</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="orders-empty">
            <p>You haven't placed any orders yet.</p>
            <a href="/shop">Explore Collection</a>
          </div>
        ) : (
          <div className="my-orders-list">

            {orders.map((order) => (
              <div className="order-card" key={order._id}>

                <div className="order-product">

                  {order.product?.image && (
                    <img
                      src={order.product.image}
                      alt={order.product.title}
                    />
                  )}

                  <div>
                    <h3>{order.product?.brand}</h3>

                    <p>{order.product?.title}</p>

                    <p>
                      Price: ${Number(order.totalPrice).toFixed(2)} CAD
                    </p>

                    <p>
                      Order Date: {formatDate(order.createdAt)}
                    </p>

                    <p>
                      Order ID: {order._id}
                    </p>

                    <p>
                      Status: <strong>{order.status}</strong>
                    </p>
                  </div>

                </div>

                <div className="order-shipping">
                  <h3>Shipping Information</h3>

                  <p>{order.shippingInformation?.fullName}</p>
                  <p>{order.shippingInformation?.street}</p>
                  <p>
                    {order.shippingInformation?.city},{' '}
                    {order.shippingInformation?.postalCode}
                  </p>
                </div>

              </div>
            ))}

          </div>
        )}

      </section>

    </main>
  );
}

export default MyAccount;