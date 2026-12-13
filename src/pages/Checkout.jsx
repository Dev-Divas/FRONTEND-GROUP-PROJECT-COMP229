
import { useState, useEffect } from 'react';
import { useAuth } from '../components/AuthContext';
import './Checkout.css';

const API_URL = 'http://localhost:3000/api';

const emptyShipping = {
  fullName: '',
  email: '',
  phone: '',
  street: '',
  city: '',
  postalCode: ''
};

const emptyPayment = {
  cardholderName: '',
  cardNumber: '',
  expiryDate: '',
  cvv: ''
};

function Checkout() {
  const { token, isAuthenticated, loading: authLoading } = useAuth();

  const [product, setProduct] = useState(null);
  const [shipping, setShipping] = useState(emptyShipping);
  const [payment, setPayment] = useState(emptyPayment);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');

  const params = new URLSearchParams(window.location.search);
  const productId = params.get('productId') || params.get('id');

  // Retrieve the selected product from MongoDB.
  useEffect(() => {
    if (authLoading) return;

    const fetchProduct = async () => {
      try {
        if (!productId) {
          throw new Error('Product ID is missing.');
        }

        const response = await fetch(
          `${API_URL}/products/${productId}`
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || 'Unable to load product.');
        }

        setProduct(result.data);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId, authLoading]);

  // Update shipping information.
  const handleShippingChange = (event) => {
    const { name, value } = event.target;

    setShipping((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // Update payment information.
  const handlePaymentChange = (event) => {
    const { name, value } = event.target;

    setPayment((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // Submit order to the backend.
  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError('');

      if (!isAuthenticated || !token) {
        throw new Error('Please log in before placing an order.');
      }

      if (!productId || !product) {
        throw new Error('Product information is missing.');
      }

      const response = await fetch(`${API_URL}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          productId: productId,
          shippingInformation: shipping
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Unable to place order.');
      }

      setOrderId(result.data._id);
      setOrderPlaced(true);

    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // Wait for authentication check.
  if (authLoading) {
    return (
      <main className="checkout-page">
        <h1>Checking your account...</h1>
      </main>
    );
  }

  // Block anonymous visitors.
  if (!isAuthenticated) {
    return (
      <main className="checkout-page">
        <div className="purchase-success">
          <h1>Login Required</h1>

          <p>
            Please log in or create an account before purchasing
            a product from REFETCH.
          </p>

          <a href="/login">LOGIN</a>

        </div>
      </main>
    );
  }

  if (loading) {
    return (
      <main className="checkout-page">
        <h1>Loading checkout...</h1>
      </main>
    );
  }

  if (error && !product) {
    return (
      <main className="checkout-page">
        <p className="manage-error">{error}</p>
        <a href="/shop">Return to Shop</a>
      </main>
    );
  }

  // Successful order confirmation.
  if (orderPlaced) {
    return (
      <main className="checkout-page">
        <div className="purchase-success">
          <h1>Purchase completed successfully!</h1>

          <p>Thank you for shopping with REFETCH.</p>

          <p>Your order ID: {orderId}</p>

          <p>Your order status: Pending</p>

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

      <form onSubmit={handleSubmit}>
        <div className="checkout-container">

          {/* Shipping information */}
          <section className="shipping-section">
            <h2>Shipping Information</h2>

            {[
              ['Full Name', 'fullName'],
              ['Email', 'email'],
              ['Phone', 'phone'],
              ['Street', 'street'],
              ['City', 'city'],
              ['Postal Code', 'postalCode']
            ].map(([label, name]) => (
              <div className="checkout-field" key={name}>
                <label htmlFor={name}>{label}</label>

                <input
                  id={name}
                  name={name}
                  type={name === 'email' ? 'email' : 'text'}
                  value={shipping[name]}
                  onChange={handleShippingChange}
                  required
                />
              </div>
            ))}
          </section>

          {/* Order summary */}
          <section className="order-summary">
            <h2>Order Summary</h2>

            {product.image && (
              <img src={product.image} alt={product.title} />
            )}

            <p>{product.brand}</p>
            <p>{product.title}</p>

            <p>
              ${Number(product.price).toFixed(2)} CAD
            </p>

            <p>Shipping: Free</p>

            <strong>
              Total: ${Number(product.price).toFixed(2)} CAD
            </strong>
          </section>

          {/* Demo payment */}
          <section className="payment-section">
            <h2>Payment Method</h2>

            <p>
              Enter demo payment information to complete your order.
              No real payment will be processed.
            </p>

            <div className="checkout-field">
              <label htmlFor="cardholderName">Cardholder Name</label>
              <input
                id="cardholderName"
                name="cardholderName"
                type="text"
                value={payment.cardholderName}
                onChange={handlePaymentChange}
                required
              />
            </div>

            <div className="checkout-field">
              <label htmlFor="cardNumber">Card Number</label>
              <input
                id="cardNumber"
                name="cardNumber"
                type="text"
                inputMode="numeric"
                maxLength="19"
                placeholder="1234 5678 9012 3456"
                value={payment.cardNumber}
                onChange={handlePaymentChange}
                required
              />
            </div>

            <div className="checkout-field">
              <label htmlFor="expiryDate">Expiry Date</label>
              <input
                id="expiryDate"
                name="expiryDate"
                type="text"
                placeholder="MM/YY"
                maxLength="5"
                value={payment.expiryDate}
                onChange={handlePaymentChange}
                required
              />
            </div>

            <div className="checkout-field">
              <label htmlFor="cvv">CVV</label>
              <input
                id="cvv"
                name="cvv"
                type="password"
                inputMode="numeric"
                maxLength="4"
                placeholder="123"
                value={payment.cvv}
                onChange={handlePaymentChange}
                required
              />
            </div>

            <p>
              This is a demonstration checkout.
              Do not enter real payment card details.
            </p>
          </section>

        </div>

        {error && (
          <p className="manage-error">{error}</p>
        )}

        <button
          className="place-order-button"
          type="submit"
          disabled={saving}
        >
          {saving ? 'PROCESSING...' : 'PLACE ORDER'}
        </button>
      </form>
    </main>
  );
}

export default Checkout;
