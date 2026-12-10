
import { useState } from 'react';
import './Checkout.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

function Checkout() {
    const params = new URLSearchParams(window.location.search);

    const product = {
        brand: params.get('brand') || 'Product Brand',
        name: params.get('name') || 'Product Name',
        price: Number((params.get('price') || '0').replace(/[^0-9.]/g, '')),
        image: params.get('image') || ''
    };

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        street: '',
        city: '',
        postalCode: ''
    });

    const [payment, setPayment] = useState({
        cardholderName: '',
        cardNumber: '',
        expiryDate: '',
        cvv: ''
    });

    const [loading, setLoading] = useState(false);
    const [orderPlaced, setOrderPlaced] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handlePaymentChange = (e) => {
        const { name, value } = e.target;

        if (name === 'cardNumber') {
            setPayment({
                ...payment,
                cardNumber: value.replace(/\D/g, '').slice(0, 19)
            });
        } else if (name === 'cvv') {
            setPayment({
                ...payment,
                cvv: value.replace(/\D/g, '').slice(0, 4)
            });
        } else {
            setPayment({
                ...payment,
                [name]: value
            });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        const number = payment.cardNumber;
        const expiry = payment.expiryDate;

        if (!Number.isFinite(product.price) || product.price <= 0) {
            setError('Invalid product information.');
            return;
        }

        // Demo card number validation
        if (!/^\d{13,19}$/.test(number)) {
            setError('Enter a valid card number.');
            return;
        }

        if (!payment.cardholderName.trim()) {
            setError('Enter cardholder name.');
            return;
        }

        if (!/^\d{3,4}$/.test(payment.cvv)) {
            setError('CVV must contain 3 or 4 digits.');
            return;
        }

        if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
            setError('Enter expiry date as MM/YY.');
            return;
        }

        const [month, year] = expiry.split('/').map(Number);
        const now = new Date();
        const fullYear = 2000 + year;

        if (
            fullYear < now.getFullYear() ||
            (fullYear === now.getFullYear() && month < now.getMonth() + 1)
        ) {
            setError('Card expiry date has passed.');
            return;
        }

        let cardBrand = 'Other';
        if (number.startsWith('4')) cardBrand = 'Visa';
        else if (/^5[1-5]/.test(number)) cardBrand = 'Mastercard';

        try {
            setLoading(true);

            const response = await fetch(`${API}/orders`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    ...formData,
                    product,
                    payment: {
                        cardholderName: payment.cardholderName,
                        cardNumberLastFour: number.slice(-4),
                        cardBrand,
                        expiryDate: expiry
                    }
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Order could not be saved.');
            }

            setOrderPlaced(true);

            setPayment({
                cardholderName: '',
                cardNumber: '',
                expiryDate: '',
                cvv: ''
            });

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (orderPlaced) {
        return (
            <main className="checkout-page">
                <div className="purchase-success">
                    <h1>Order placed successfully!</h1>
                    <p>Thank you for shopping with REFETCH.</p>
                    <p>Your order has been saved.</p>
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

                    <section className="shipping-section">
                        <h2>Shipping Information</h2>

                        {[
                            ['Full Name', 'fullName', 'text'],
                            ['Email', 'email', 'email'],
                            ['Phone', 'phone', 'tel'],
                            ['Street', 'street', 'text'],
                            ['City', 'city', 'text'],
                            ['Postal Code', 'postalCode', 'text']
                        ].map(([label, name, type]) => (
                            <div className="checkout-field" key={name}>
                                <label htmlFor={name}>{label}</label>
                                <input
                                    id={name}
                                    name={name}
                                    type={type}
                                    value={formData[name]}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        ))}
                    </section>

                    <section className="order-summary">
                        <h2>Order Summary</h2>

                        {product.image && (
                            <img src={product.image} alt={product.name} />
                        )}

                        <p>{product.brand}</p>
                        <p>{product.name}</p>
                        <p>${product.price.toFixed(2)} CAD</p>
                        <p>Shipping: Free</p>
                        <strong>Total: ${product.price.toFixed(2)} CAD</strong>
                    </section>

                    <section className="payment-section">
                        <h2>Payment Method</h2>

                        <div className="checkout-field">
                            <label>Cardholder Name</label>
                            <input
                                name="cardholderName"
                                value={payment.cardholderName}
                                onChange={handlePaymentChange}
                                required
                            />
                        </div>

                        <div className="checkout-field">
                            <label>Card Number </label>
                            <input
                                name="cardNumber"
                                value={payment.cardNumber}
                                onChange={handlePaymentChange}
                                inputMode="numeric"
                                placeholder="Enter card number"
                                required
                            />
                        </div>

                        <div className="checkout-field">
                            <label>Expiry Date (MM/YY)</label>
                            <input
                                name="expiryDate"
                                value={payment.expiryDate}
                                onChange={handlePaymentChange}
                                placeholder="MM/YY"
                                required
                            />
                        </div>

                        <div className="checkout-field">
                            <label>CVV (Test Only)</label>
                            <input
                                name="cvv"
                                type="password"
                                value={payment.cvv}
                                onChange={handlePaymentChange}
                                inputMode="numeric"
                                placeholder="123"
                                required
                            />
                        </div>

                        
                    </section>

                </div>

                {error && (
                    <p className="checkout-error">{error}</p>
                )}

                <button
                    className="place-order-button"
                    type="submit"
                    disabled={loading}
                >
                    {loading ? 'PLACING ORDER...' : 'PLACE ORDER'}
                </button>
            </form>
        </main>
    );
}

export default Checkout;
