import { useState, useEffect } from 'react';
import { useAuth } from '../components/AuthContext';
import './MyAccount.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

function MyAccount() {
  const { user, logout, token, updateProfile } = useAuth();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Edit Profile
  const [editingProfile, setEditingProfile] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [profileMessage, setProfileMessage] = useState('');
  const [profileError, setProfileError] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);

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

  // Load current user information
useEffect(() => {
  setUsername(user?.username || '');
  setEmail(user?.email || '');
}, [user]);

// Save profile changes
const handleProfileUpdate = async (e) => {
  e.preventDefault();

  setProfileMessage('');
  setProfileError('');
  setSavingProfile(true);

  try {
    await updateProfile({
      username,
      email
    });

    setProfileMessage('Profile updated successfully!');
    setEditingProfile(false);

  } catch (err) {
    setProfileError(err.message || 'Unable to update profile.');
  } finally {
    setSavingProfile(false);
  }
};

  return (
    <main className="my-account-page">

      <section className="account-header">
        <div>
          <h1>My Account</h1>
          <p>Welcome Back, {user?.username || user?.name || 'User'}!</p>
        </div>

        <div>
          <a href="/manage-products" className="add-product-button">
            + ADD PRODUCT
          </a>

          <button
            type="button"
            className="add-product-button"
            onClick={logout}
          >
            LOGOUT
          </button>
        </div>
      </section>

      {/* Edit Profile */}
<section className="edit-profile-section">
  <h2>My Profile</h2>
  <p>Manage your account information.</p>

  {!editingProfile ? (
    <>
      <p><strong>Username:</strong> {user?.username}</p>
      <p><strong>Email:</strong> {user?.email}</p>

      <button
        type="button"
        className="add-product-button"
        onClick={() => {
          setUsername(user?.username || '');
          setEmail(user?.email || '');
          setProfileMessage('');
          setProfileError('');
          setEditingProfile(true);
        }}
      >
        EDIT PROFILE
      </button>
    </>
  ) : (
    <form onSubmit={handleProfileUpdate}>
      <div>
        <label htmlFor="profile-username">Username</label>
        <input
          id="profile-username"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
      </div>

      <div>
        <label htmlFor="profile-email">Email</label>
        <input
          id="profile-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <button
        type="submit"
        className="add-product-button"
        disabled={savingProfile}
      >
        {savingProfile ? 'SAVING...' : 'SAVE CHANGES'}
      </button>

      <button
        type="button"
        className="add-product-button"
        onClick={() => {
          setEditingProfile(false);
          setProfileError('');
          setUsername(user?.username || '');
          setEmail(user?.email || '');
        }}
      >
        CANCEL
      </button>
    </form>
  )}

  {profileMessage && <p>{profileMessage}</p>}
  {profileError && <p>{profileError}</p>}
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