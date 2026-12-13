
import { useEffect, useState } from 'react';
import { useAuth } from '../components/AuthContext';
import './ManageProducts.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const emptyProduct = {
    name: '',
    brand: '',
    category: '',
    size: '',
    price: '',
    condition: '',
    description: '',
    image: '',
    availableFrom: '',
    expiryDate: ''
};

function ManageProducts() {
    const { token } = useAuth();

    const [products, setProducts] = useState([]);
    const [formData, setFormData] = useState({ ...emptyProduct });
    const [editingId, setEditingId] = useState(null);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // API request
    const apiRequest = async (path, options = {}) => {
        if (!token) {
            throw new Error('Please log in before managing products.');
        }

        const response = await fetch(`${API}${path}`, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
                ...options.headers
            }
        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
            throw new Error(data.message || 'Something went wrong.');
        }

        return data;
    };

    // Load seller products
    const loadProducts = async () => {
        try {
            const data = await apiRequest('/products/mine');
            setProducts(data.data || []);
        } catch (error) {
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (token) {
            setLoading(true);
            loadProducts();
        } else {
            setProducts([]);
            setMessage('Please log in before managing products.');
            setLoading(false);
        }
    }, [token]);

    // Handle form changes
    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    // Add or update product
    const handleSubmit = async (event) => {
        event.preventDefault();
        setMessage('');

        if (!token) {
            setMessage('Please log in before adding a product.');
            return;
        }

        try {
            setSaving(true);

            const productData = {
                title: formData.name.trim(),
                brand: formData.brand.trim(),
                category: formData.category,
                size: formData.size.trim(),
                price: Number(formData.price),
                condition: formData.condition,
                description: formData.description.trim(),
                image: formData.image.trim(),
                availableFrom: formData.availableFrom,
                expiryDate: formData.expiryDate || null
            };

            if (editingId) {
                await apiRequest(`/products/${editingId}`, {
                    method: 'PUT',
                    body: JSON.stringify(productData)
                });

                setMessage('Product updated successfully.');
            } else {
                await apiRequest('/products', {
                    method: 'POST',
                    body: JSON.stringify(productData)
                });

                setMessage('Product added successfully.');
            }

            setFormData({ ...emptyProduct });
            setEditingId(null);

            await loadProducts();

        } catch (error) {
            setMessage(error.message);
        } finally {
            setSaving(false);
        }
    };

    // Edit product
    const handleEdit = (product) => {
        setFormData({
            name: product.title || '',
            brand: product.brand || '',
            category: product.category || '',
            size: product.size || '',
            price: product.price ?? '',
            condition: product.condition || '',
            description: product.description || '',
            image: product.image || '',
            availableFrom: product.availableFrom
                ? new Date(product.availableFrom).toISOString().substring(0, 10)
                : '',
            expiryDate: product.expiryDate
                ? new Date(product.expiryDate).toISOString().substring(0, 10)
                : ''
        });

        setEditingId(product._id);
        setMessage('');

        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Deactivate product
    const handleDeactivate = async (id) => {
        if (!window.confirm('Are you sure you want to deactivate this product?')) {
            return;
        }

        try {
            setMessage('');

            await apiRequest(`/products/${id}/disable`, {
                method: 'PUT'
            });

            setMessage('Product deactivated successfully.');
            await loadProducts();

        } catch (error) {
            setMessage(error.message);
        }
    };

    // Cancel editing
    const handleCancelEdit = () => {
        setEditingId(null);
        setFormData({ ...emptyProduct });
        setMessage('');
    };

    return (
        <main className="manage-products-page">

            <header className="manage-products-header">
                <h1>Manage My Products</h1>
                <p>Give your luxury pieces a new home with REFETCH.</p>
            </header>

            <section className="product-form-section">

                <h2>{editingId ? 'Edit Product' : 'Add a New Product'}</h2>

                <p className="manage-section-description">
                    Enter the details of the item you want to sell.
                </p>

                {message && (
                    <p role="status" aria-live="polite">
                        {message}
                    </p>
                )}

                <form className="manage-product-form" onSubmit={handleSubmit}>
                    <div className="manage-form-grid">

                        <div className="manage-field">
                            <label htmlFor="name">Product Name</label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter product name"
                                required
                            />
                        </div>

                        <div className="manage-field">
                            <label htmlFor="brand">Brand</label>
                            <input
                                id="brand"
                                name="brand"
                                type="text"
                                value={formData.brand}
                                onChange={handleChange}
                                placeholder="e.g. Chanel"
                                required
                            />
                        </div>

                        <div className="manage-field">
                            <label htmlFor="category">Category</label>
                            <select
                                id="category"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select category</option>
                                <option value="Bags">Bags</option>
                                <option value="Clothing">Clothing</option>
                                <option value="Shoes">Shoes</option>
                                <option value="Accessories">Accessories</option>
                            </select>
                        </div>

                        <div className="manage-field">
                            <label htmlFor="size">Size</label>
                            <input
                                id="size"
                                name="size"
                                type="text"
                                value={formData.size}
                                onChange={handleChange}
                                placeholder="e.g. Medium, 38, One Size"
                                required
                            />
                        </div>

                        <div className="manage-field">
                            <label htmlFor="price">Price (CAD)</label>
                            <input
                                id="price"
                                name="price"
                                type="number"
                                min="0.01"
                                step="0.01"
                                value={formData.price}
                                onChange={handleChange}
                                placeholder="Enter price"
                                required
                            />
                        </div>

                        <div className="manage-field">
                            <label htmlFor="condition">Condition</label>
                            <select
                                id="condition"
                                name="condition"
                                value={formData.condition}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select condition</option>
                                <option value="New">New</option>
                                <option value="Like New">Like New</option>
                                <option value="Very Good">Very Good</option>
                                <option value="Good">Good</option>
                            </select>
                        </div>

                        <div className="manage-field">
                            <label htmlFor="image">Product Image URL</label>
                            <input
                                id="image"
                                name="image"
                                type="url"
                                value={formData.image}
                                onChange={handleChange}
                                placeholder="https://example.com/image.jpg"
                                required
                            />
                        </div>

                        <div className="manage-field">
                            <label htmlFor="availableFrom">Available From</label>
                            <input
                                id="availableFrom"
                                name="availableFrom"
                                type="date"
                                value={formData.availableFrom}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="manage-field">
                            <label htmlFor="expiryDate">Expiry Date (Optional)</label>
                            <input
                                id="expiryDate"
                                name="expiryDate"
                                type="date"
                                min={formData.availableFrom || undefined}
                                value={formData.expiryDate}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="manage-field full-width">
                            <label htmlFor="description">Description</label>
                            <textarea
                                id="description"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Describe your product..."
                                rows="4"
                                required
                            />
                        </div>

                    </div>

                    <div className="manage-form-actions">
                        <button
                            type="submit"
                            className="manage-submit-button"
                            disabled={saving || !token}
                        >
                            {saving
                                ? 'SAVING...'
                                : editingId
                                    ? 'SAVE CHANGES'
                                    : 'ADD PRODUCT'}
                        </button>

                        {editingId && (
                            <button
                                type="button"
                                className="manage-cancel-button"
                                onClick={handleCancelEdit}
                            >
                                CANCEL
                            </button>
                        )}
                    </div>
                </form>
            </section>

            <section className="my-products-section">

                <h2>My Products</h2>

                <p className="manage-section-description">
                    View and manage your listed items.
                </p>

                {loading ? (
                    <p>Loading products...</p>
                ) : products.length === 0 ? (
                    <div className="manage-empty-state">
                        <p>You haven't listed any products yet.</p>
                        <span>Your listed items will appear here.</span>
                    </div>
                ) : (
                    <div className="manage-products-list">

                        {products.map((product) => (
                            <article
                                className="manage-product-card"
                                key={product._id}
                            >
                                <div className="manage-product-image">
                                    <img
                                        src={product.image}
                                        alt={product.title}
                                    />
                                </div>

                                <div className="manage-product-info">
                                    <span className="manage-product-brand">
                                        {product.brand}
                                    </span>

                                    <h3>{product.title}</h3>

                                    <p>Category: {product.category || 'Not set'}</p>
                                    <p>Size: {product.size}</p>
                                    <p>{product.condition}</p>

                                    <p>
                                        Available From: {product.availableFrom
                                            ? new Date(product.availableFrom).toLocaleDateString()
                                            : 'Not set'}
                                    </p>

                                    <p>
                                        Expiry Date: {product.expiryDate
                                            ? new Date(product.expiryDate).toLocaleDateString()
                                            : 'No expiry date'}
                                    </p>

                                    <strong>
                                        ${Number(product.price).toFixed(2)} CAD
                                    </strong>

                                    <span
                                        className={`manage-status ${
                                            product.status === 'Available'
                                                ? 'status-active'
                                                : 'status-inactive'
                                        }`}
                                    >
                                        {product.status}
                                    </span>
                                </div>

                                <div className="manage-product-actions">
                                    {product.status === 'Available' && (
                                        <>
                                            <button
                                                type="button"
                                                className="manage-edit-button"
                                                onClick={() => handleEdit(product)}
                                            >
                                                EDIT
                                            </button>

                                            <button
                                                type="button"
                                                className="manage-deactivate-button"
                                                onClick={() => handleDeactivate(product._id)}
                                            >
                                                DEACTIVATE
                                            </button>
                                        </>
                                    )}
                                </div>
                            </article>
                        ))}

                    </div>
                )}
            </section>
        </main>
    );
}

export default ManageProducts;
