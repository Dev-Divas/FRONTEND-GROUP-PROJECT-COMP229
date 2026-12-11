import './Navbar.css';
import { useAuth } from './AuthContext';

function Navbar() {
  const { token, user, logout, canManageProducts } = useAuth();

  return (
    <nav className="navbar">
      <a href="/" className="navbar-logo">
        <img src="/images/refetch-logo.png" alt="REFETCH Logo" />
      </a>

      <div className="navbar-links">
        <a href="/">Home</a>

        <div className="navbar-dropdown">
          <a href="/shop">Shop</a>

          <div className="dropdown-menu">
            <a href="/shop">All Products</a>
            <a href="/shop?category=Bags">Bags</a>
            <a href="/shop?category=Clothing">Clothing</a>
            <a href="/shop?category=Shoes">Shoes</a>
            <a href="/shop?category=Accessories">Accessories</a>
          </div>
        </div>

        {token ? (
          <>
            {canManageProducts && (
              <a href="/manage-products">Manage Products</a>
            )}
            <a href="/my-account">{user?.username || 'My Account'}</a>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                logout();
              }}
            >
              Logout
            </a>
          </>
        ) : (
          <a href="/login">Login</a>
        )}
      </div>
    </nav>
  );
}

export default Navbar;