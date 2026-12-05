
import { useState } from 'react';
import './ManageProducts.css';

const emptyProduct = {
  name: '',
  brand: '',
  category: '',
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

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (editingId) {
      setProducts((previous) =>
        previous.map((product) =>
          product.id === editingId
            ? { ...product, ...formData }
            : product
        )
      );
      setEditingId(null);
    } else {
      const newProduct = {
        ...formData,
        id: Date.now(),
        status: 'Active',
        createdAt: new Date().toISOString()
      };

      setProducts((previous) => [...previous, newProduct]);
    }

    setFormData(emptyProduct);
  };

  const handleEdit = (product) => {
    setFormData({
      name: product.name,
      brand: product.brand,
      category: product.category,
      price: product.price,
      condition: product.condition,
      description: product.description,
      image: product.image,
      availableFrom: product.availableFrom,
      expiryDate: product.expiryDate
    });

    setEditingId(product.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeactivate = (id) => {
    setProducts((previous) =>
      previous.map((product) =>
        product.id === id
          ? {
              ...product,
              status: product.status === 'Active' ? 'Inactive' : 'Active'
            }
          : product
      )
    );
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData(emptyProduct);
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
            <button type="submit" className="manage-submit-button">
              {editingId ? 'SAVE CHANGES' : 'ADD PRODUCT'}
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

        {products.length === 0 ? (
          <div className="manage-empty-state">
            <p>You haven't listed any products yet.</p>
            <span>Your listed items will appear here.</span>
          </div>
        ) : (
          <div className="manage-products-list">
            {products.map((product) => (
              <article className="manage-product-card" key={product.id}>
                <div className="manage-product-image">
                  <img src={product.image} alt={product.name} />
                </div>

                <div className="manage-product-info">
                  <span className="manage-product-brand">{product.brand}</span>
                  <h3>{product.name}</h3>
                  <p>{product.category} · {product.condition}</p>
                  <strong>${Number(product.price).toFixed(2)} CAD</strong>
                  <span
                    className={`manage-status ${
                      product.status === 'Active' ? 'status-active' : 'status-inactive'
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

                  <button
                    type="button"
                    className="manage-deactivate-button"
                    onClick={() => handleDeactivate(product.id)}
                  >
                    {product.status === 'Active' ? 'DEACTIVATE' : 'REACTIVATE'}
                  </button>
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
