
import { useState } from 'react';
import './Checkout.css';

function Checkout() {
  const [orderPlaced, setOrderPlaced] = useState(false);

  const params = new URLSearchParams(window.location.search);

  const product = {
    brand: params.get('brand') || 'Product Brand',
    name: params.get('name') || 'Product Name',
    price: params.get('price') || '0.00 CAD',
    image: params.get('image') || ''
  };

  if (orderPlaced) {
    return (
      <main className="checkout-page">
        <div className="purchase-success">
          <h1>Purchase completed successfully!</h1>
          <p>Thank you for shopping with REFETCH.</p>
          <a href="/shop">Continue Shopping</a>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <h1>Checkout</h1>

      <p className="checkout-subtitle">
        Complete your purchase and give your next favorite piece a new home.
      </p>

      <div className="checkout-container">

        {/* shipping information */}
        <section className="shipping-section">
          <h2>Shipping Information</h2>

          {['Full Name', 'Email', 'Phone', 'Street', 'City', 'Postal Code'].map((field) => (
            <div className="checkout-field" key={field}>
              <label>{field}</label>
              <input type="text" />
            </div>
          ))}
        </section>

        {/* order summary */}
        <section className="order-summary">
          <h2>Order Summary</h2>

          {product.image && (
            <img src={product.image} alt={product.name} />
          )}

          <p>{product.brand}</p>
          <p>{product.name}</p>
          <p>${product.price}</p>
          <p>Shipping: Free</p>

          <strong>Total: ${product.price}</strong>
        </section>

        {/* payment method */}
        <section className="payment-section">
          <h2>Payment Method</h2>

          {['Cardholder Name', 'Card Number', 'Expiry Date', 'CVV'].map((field) => (
            <div className="checkout-field" key={field}>
              <label>{field}</label>
              <input type="text" />
            </div>
          ))}
        </section>

      </div>

      <button
        className="place-order-button"
        type="button"
        onClick={() => setOrderPlaced(true)}
      >
        PLACE ORDER
      </button>
    </main>
  );
}

export default Checkout;
