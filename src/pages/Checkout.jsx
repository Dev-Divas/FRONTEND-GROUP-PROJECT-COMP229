
import { useState, useEffect } from 'react';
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
<<<<<<< Updated upstream
  const [product, setProduct] = useState(null);
  const [shipping, setShipping] = useState(emptyShipping);
  const [payment, setPayment] = useState(emptyPayment);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');

=======
>>>>>>> Stashed changes
  const params = new URLSearchParams(window.location.search);
  const productId = params.get('productId') || params.get('id');

<<<<<<< Updated upstream
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        if (!productId) {
          throw new Error('Product ID is missing.');
        }

        const response = await fetch(`${API_URL}/products/${productId}`);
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
  }, [productId]);

  const handleShippingChange = (event) => {
    const { name, value } = event.target;

    setShipping((previous) => ({
      ...previous,
      [name]: value
    }));
  };
=======
  const productId = params.get('id');

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [error, setError] = useState('');

  const [shippingInformation, setShippingInformation] = useState({
    fullName: '',
    email: '',
    phone: '',
    street: '',
    city: '',
    postalCode: ''
  });

  // Retrieve the selected product from MongoDB.
  useEffect(() => {
    async function getProduct() {
      try {
        const response = await fetch(
          `http://localhost:3000/api/products/${productId}`
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error('Unable to retrieve product.');
        }

        setProduct(result.data);

      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    if (productId) {
      getProduct();
    } else {
      setError('Product ID is missing.');
      setLoading(false);
    }
  }, [productId]);

  // Update shipping information when the user types.
  function handleChange(event) {
    setShippingInformation({
      ...shippingInformation,
      [event.target.name]: event.target.value
    });
  }

  // Create an order in MongoDB.
  async function handlePlaceOrder() {
    try {
      setError('');

      const token = localStorage.getItem('token');

      if (!token) {
        throw new Error('Please log in before placing an order.');
      }

      const response = await fetch(
        'http://localhost:3000/api/orders',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            productId,
            shippingInformation
          })
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to place order.');
      }

      setOrderPlaced(true);

    } catch (error) {
      setError(error.message);
    }
  }

  if (loading) {
    return <main className="checkout-page">Loading product...</main>;
  }

  if (error && !product) {
    return <main className="checkout-page">{error}</main>;
  }
>>>>>>> Stashed changes

  const handlePaymentChange = (event) => {
    const { name, value } = event.target;

    setPayment((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError('');

      const token = localStorage.getItem('refetch_token');

      if (!token) {
        throw new Error('Please log in before placing your order.');
      }

      if (!productId || !product) {
        throw new Error('Product information is missing.');
      }

      // Demo payment validation only.
      // Card details are not sent to the backend.
      const cardNumber = payment.cardNumber.replace(/\s/g, '');

      if (cardNumber.length < 13 || cardNumber.length > 19) {
        throw new Error('Please enter a valid demo card number.');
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

      // Clear demo payment details after the order.
      setPayment(emptyPayment);

    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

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

<<<<<<< Updated upstream
          {/* Shipping Information */}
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

          {/* Order Summary */}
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

          {/* Payment Method */}
          <section className="payment-section">
            <h2>Payment Method</h2>

            <p className="payment-description">
            </p>

            <div className="checkout-field">
              <label htmlFor="cardholderName">Cardholder Name</label>

              <input
                id="cardholderName"
                name="cardholderName"
                type="text"
                placeholder="Name on card"
                value={payment.cardholderName}
                onChange={handlePaymentChange}
                autoComplete="off"
=======
        {/* Shipping information */}
        <section className="shipping-section">
          <h2>Shipping Information</h2>

          {[
            { label: 'Full Name', name: 'fullName' },
            { label: 'Email', name: 'email' },
            { label: 'Phone', name: 'phone' },
            { label: 'Street', name: 'street' },
            { label: 'City', name: 'city' },
            { label: 'Postal Code', name: 'postalCode' }
          ].map((field) => (
            <div className="checkout-field" key={field.name}>
              <label>{field.label}</label>
              <input
                type="text"
                name={field.name}
                value={shippingInformation[field.name]}
                onChange={handleChange}
>>>>>>> Stashed changes
                required
              />
            </div>

<<<<<<< Updated upstream
            <div className="checkout-field">
              <label htmlFor="cardNumber">Card Number</label>

              <input
                id="cardNumber"
                name="cardNumber"
                type="text"
                placeholder="1234 5678 9012 3456"
                value={payment.cardNumber}
                onChange={(event) => {
                  const value = event.target.value
                    .replace(/\D/g, '')
                    .slice(0, 19);

                  setPayment((previous) => ({
                    ...previous,
                    cardNumber: value.replace(/(.{4})/g, '$1 ').trim()
                  }));
                }}
                inputMode="numeric"
                autoComplete="off"
                required
              />
            </div>
=======
        {/* Order summary */}
        <section className="order-summary">
          <h2>Order Summary</h2>

          {product.image && (
            <img src={product.image} alt={product.title} />
          )}

          <p>{product.brand}</p>
          <p>{product.title}</p>
          <p>${product.price.toFixed(2)}</p>
          <p>Shipping: Free</p>

          <strong>Total: ${product.price.toFixed(2)}</strong>
        </section>
>>>>>>> Stashed changes

            <div className="payment-card-grid">
              <div className="checkout-field">
                <label htmlFor="expiryDate">Expiry Date</label>

<<<<<<< Updated upstream
                <input
                  id="expiryDate"
                  name="expiryDate"
                  type="text"
                  placeholder="MM/YY"
                  maxLength="5"
                  value={payment.expiryDate}
                  onChange={(event) => {
                    let value = event.target.value.replace(/\D/g, '');

                    if (value.length > 2) {
                      value = value.slice(0, 2) + '/' + value.slice(2, 4);
                    }

                    setPayment((previous) => ({
                      ...previous,
                      expiryDate: value
                    }));
                  }}
                  autoComplete="off"
                  pattern="(0[1-9]|1[0-2])\/[0-9]{2}"
                  required
                />
              </div>

              <div className="checkout-field">
                <label htmlFor="cvv">CVV</label>

                <input
                  id="cvv"
                  name="cvv"
                  type="password"
                  placeholder="123"
                  maxLength="4"
                  value={payment.cvv}
                  onChange={(event) => {
                    const value = event.target.value
                      .replace(/\D/g, '')
                      .slice(0, 4);

                    setPayment((previous) => ({
                      ...previous,
                      cvv: value
                    }));
                  }}
                  inputMode="numeric"
                  autoComplete="off"
                  required
                />
              </div>
            </div>

            <p className="payment-note">
              Note: This is a demo checkout.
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
=======
      {error && <p className="checkout-error">{error}</p>}

      <button
        className="place-order-button"
        type="button"
        onClick={handlePlaceOrder}
      >
        PLACE ORDER
      </button>
>>>>>>> Stashed changes
    </main>
  );
}

export default Checkout;
