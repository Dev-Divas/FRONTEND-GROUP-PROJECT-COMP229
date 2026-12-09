<<<<<<< Updated upstream

import { useState, useEffect } from 'react';
import './Shop.css';

=======
import { useState, useEffect } from 'react';
import './Shop.css';

// Product categories displayed in the shop navigation
>>>>>>> Stashed changes
const categories = [
  'All Products',
  'Bags',
  'Clothing',
  'Shoes',
  'Accessories'
];

function Shop() {
  // Store products retrieved from the backend
  const [products, setProducts] = useState([]);

  // Store the selected category
  const initialCategory = new URLSearchParams(
    window.location.search
  ).get('category') || 'All Products';

  const [selectedCategory, setSelectedCategory] = useState(
    categories.includes(initialCategory)
      ? initialCategory
      : 'All Products'
  );

<<<<<<< Updated upstream
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch('http://localhost:3000/api/products');
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error('Could not load products.');
        }

        setProducts(result.data);
=======
  // Store loading and error information
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Get available products from the database
  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch(
          'http://localhost:3000/api/products'
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || 'Could not load products.');
        }

        setProducts(result.data || []);
>>>>>>> Stashed changes
      } catch (error) {
        console.log(error);
        setError('Unable to load products. Please try again.');
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

<<<<<<< Updated upstream
=======
  // Filter products based on the selected category
>>>>>>> Stashed changes
  const filteredProducts = selectedCategory === 'All Products'
    ? products
    : products.filter(
        (product) => product.category === selectedCategory
      );

  // Format product prices in Canadian dollars
  function formatPrice(price) {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD'
    }).format(price);
  }

  return (
    <main className="shop-page">

      {/* Shop heading */}
      <section className="shop-heading">
        <h1>
          Discover <em>Luxury.</em>
        </h1>
        <p>
          Explore pre-loved designer pieces and find your next favorite.
        </p>
      </section>

      <section className="shop-content">

        {/* Category navigation */}
        <nav className="shop-categories">
          {categories.map((category) => (
            <button
              key={category}
              className={selectedCategory === category ? 'active' : ''}
              type="button"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </nav>

<<<<<<< Updated upstream
        {loading && <p>Loading products...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && (
          <div className="shop-products">
            {filteredProducts.map((product) => (
              <a
                href={`/product-details?productId=${encodeURIComponent(product._id)}&brand=${encodeURIComponent(product.brand)}&name=${encodeURIComponent(product.title)}&price=${encodeURIComponent(product.price)}&image=${encodeURIComponent(product.image)}&category=${encodeURIComponent(product.category)}`}
                className="shop-product-card"
                key={product._id}
              >
                <div className="shop-product-image">
                  <img src={product.image} alt={product.title} />
                </div>

                <div className="shop-product-info">
                  <h2>{product.brand}</h2>
                  <p>{product.title}</p>
                  <span>{Number(product.price).toLocaleString('en-CA', {
                    style: 'currency',
                    currency: 'CAD'
                  })}</span>
                </div>
              </a>
            ))}
          </div>
        )}

        {!loading && !error && filteredProducts.length === 0 && (
          <p>No products found in this category.</p>
        )}
=======
        {/* Product listing */}
        <div className="shop-products">

          {loading && <p>Loading products...</p>}

          {!loading && error && <p>{error}</p>}

          {!loading && !error && filteredProducts.length === 0 && (
            <p>No products are currently available in this category.</p>
          )}

          {!loading && !error && filteredProducts.map((product) => (
            <a
              href={`/product-details?id=${product._id}`}
              className="shop-product-card"
              key={product._id}
            >
              <div className="shop-product-image">
                <img
                  src={product.image}
                  alt={product.title}
                />
              </div>

              <div className="shop-product-info">
                <h2>{product.brand}</h2>
                <p>{product.title}</p>
                <span>{formatPrice(product.price)}</span>
              </div>
            </a>
          ))}

        </div>
>>>>>>> Stashed changes
      </section>
    </main>
  );
}

export default Shop;
