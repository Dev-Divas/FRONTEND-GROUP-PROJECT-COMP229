
import './MyAccount.css';

function MyAccount() {
  return (
    <main className="my-account-page">
      <section className="account-header">
        <div>
          <h1>My Account</h1>
          <p>Welcome Back!</p>
        </div>

        <a href="/manage-products" className="add-product-button">
          + ADD PRODUCT
        </a>
      </section>

      <section className="my-orders-section">
        <h2>My Orders</h2>

        <div className="orders-empty">
          <p>You haven't placed any orders yet.</p>
          <a href="/shop">Explore Collection</a>
        </div>
      </section>
    </main>
  );
}

export default MyAccount;
