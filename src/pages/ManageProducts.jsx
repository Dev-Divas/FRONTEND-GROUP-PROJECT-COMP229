
import { useState, useEffect } from 'react';
import './ManageProducts.css';

// Backend API URL.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// Default product form values.
const emptyProduct = {
  title: '',
  brand: '',
  category: '',
  subcategory: '',
  size: '',
  price: '',
  condition: '',
  description: '',
  image: '',
  availableFrom: '',
  expiryDate: ''
};

function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState(emptyProduct);
  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  // Retrieves the JWT token from browser storage.
// Retrieves the JWT token from browser storage.
const getToken = () => {
    return localStorage.getItem('refetch_token');
};

  // Retrieves products belonging to the logged-in seller.
  const fetchMyProducts = async () => {
    try {
      setLoading(true);
      setError('');

      const token = getToken();

      if (!token) {
        throw new Error('Please log in to manage your products.');
      }

      const response = await fetch(`${API_URL}/products/mine`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Unable to retrieve products.');
      }

      const formattedProducts = result.data.map((product) => ({
        id: product._id,
        title: product.title,
        brand: product.brand,
        category: product.category,
        subcategory: product.subcategory,
        size: product.size,
        price: product.price,
        condition: product.condition,
        description: product.description,
        image: product.image,
        availableFrom: product.availableFrom
          ? product.availableFrom.substring(0, 10)
          : '',
        expiryDate: product.expiryDate
          ? product.expiryDate.substring(0, 10)
          : '',
        status: product.status
      }));

      setProducts(formattedProducts);

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Loads seller products when the page opens.
  useEffect(() => {
    fetchMyProducts();
  }, []);

  // Updates form values.
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // Creates a product or updates an existing product.
  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError('');
      setMessage('');

      const token = getToken();

      if (!token) {
        throw new Error('Please log in before adding a product.');
      }

      if (
        formData.expiryDate &&
        formData.availableFrom &&
        formData.expiryDate < formData.availableFrom
      ) {
        throw new Error('Expiry date cannot be before the available date.');
      }

      const productData = {
        title: formData.title,
        brand: formData.brand,
        category: formData.category,
        subcategory: formData.subcategory,
        size: formData.size,
        price: Number(formData.price),
        condition: formData.condition,
        description: formData.description,
        image: formData.image,
        availableFrom: formData.availableFrom,
        expiryDate: formData.expiryDate || null
      };

      const url = editingId
        ? `${API_URL}/products/${editingId}`
        : `${API_URL}/products`;

      const response = await fetch(url, {
        method: editingId ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(productData)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Unable to save product.');
      }

      setMessage(
        editingId
          ? 'Product updated successfully!'
          : 'Product added successfully!'
      );

      setFormData(emptyProduct);
      setEditingId(null);

      await fetchMyProducts();

    } catch (error) {
      setError(error.message);
    } finally {
      setSaving(false);
    }
  };

  // Loads a product into the form for editing.
  const handleEdit = (product) => {
    setFormData({
      title: product.title,
      brand: product.brand,
      category: product.category,
      subcategory: product.subcategory,
      size: product.size,
      price: product.price,
      condition: product.condition,
      description: product.description,
      image: product.image,
      availableFrom: product.availableFrom,
      expiryDate: product.expiryDate
    });

    setEditingId(product.id);
    setMessage('');
    setError('');

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Changes product status instead of deleting the record.
  const handleDeactivate = async (product) => {
    try {
      setError('');
      setMessage('');

      const token = getToken();

      if (!token) {
        throw new Error('Please log in first.');
      }

      const response = await fetch(
        `${API_URL}/products/${product.id}/disable`,
        {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Unable to deactivate product.');
      }

      setMessage('Product deactivated successfully.');

      await fetchMyProducts();

    } catch (error) {
      setError(error.message);
    }
  };

  // Cancels editing and resets the form.
  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData(emptyProduct);
    setError('');
    setMessage('');
  };

  // Reactivates a previously disabled product.
  const handleReactivate = async (product) => {
    try {
      setError('');
      setMessage('');

      const token = getToken();

      const response = await fetch(`${API_URL}/products/${product.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          status: 'Available'
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Unable to reactivate product.');
      }

      setMessage('Product reactivated successfully.');

      await fetchMyProducts();

    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <main className="manage-products-page">

      {/* Page heading */}
      <header className="manage-products-header">
        <h1>Manage My Products</h1>
        <p>Give your luxury pieces a new home with REFETCH.</p>
      </header>

      {/* Feedback messages */}
      {error && (
        <p className="manage-error">{error}</p>
      )}

      {message && (
        <p className="manage-success">{message}</p>
      )}

      {/* Product creation and editing form */}
      <section className="product-form-section">
        <h2>{editingId ? 'Edit Product' : 'Add a New Product'}</h2>

        <p className="manage-section-description">
          Enter the details of the item you want to sell.
        </p>

        <form
          className="manage-product-form"
          onSubmit={handleSubmit}
        >
          <div className="manage-form-grid">

            <div className="manage-field">
              <label htmlFor="title">Product Name</label>
              <input
                id="title"
                name="title"
                value={formData.title}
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
              <label htmlFor="subcategory">Subcategory</label>
              <input
                id="subcategory"
                name="subcategory"
                value={formData.subcategory}
                onChange={handleChange}
                placeholder="e.g. Handbags, Jackets, Sneakers"
                required
              />
            </div>

            <div className="manage-field">
              <label htmlFor="size">Size</label>
              <input
                id="size"
                name="size"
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
                rows="4"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your product..."
                required
              />
            </div>

          </div>

          <div className="manage-form-actions">
            <button
              type="submit"
              className="manage-submit-button"
              disabled={saving}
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

      {/* Seller product listings */}
      <section className="my-products-section">
        <h2>My Products</h2>

        <p className="manage-section-description">
          View and manage your listed items.
        </p>

        {loading ? (
          <p>Loading your products...</p>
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
                key={product.id}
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

                  <p>
                    {product.category} · {product.subcategory}
                  </p>

                  <p>
                    Size: {product.size} · {product.condition}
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
                  <button
                    type="button"
                    className="manage-edit-button"
                    onClick={() => handleEdit(product)}
                  >
                    EDIT
                  </button>

                  {product.status === 'Available' ? (
                    <button
                      type="button"
                      className="manage-deactivate-button"
                      onClick={() => handleDeactivate(product)}
                    >
                      DEACTIVATE
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="manage-edit-button"
                      onClick={() => handleReactivate(product)}
                    >
                      REACTIVATE
                    </button>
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
