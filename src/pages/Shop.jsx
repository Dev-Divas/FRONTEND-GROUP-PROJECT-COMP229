
import { useEffect, useState } from 'react';
import './Shop.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const categories = [
  'All Products',
  'Bags',
  'Clothing',
  'Shoes',
  'Accessories'
];

function Shop() {
  const initialCategory = new URLSearchParams(
    window.location.search
  ).get('category') || 'All Products';

  const [selectedCategory, setSelectedCategory] = useState(
    categories.includes(initialCategory)
      ? initialCategory
      : 'All Products'
  );

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  // Load products directly from MongoDB.
  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        setErrorMessage('');

        const response = await fetch(`${API}/products`, {
          cache: 'no-store'
        });

        if (!response.ok) {
          throw new Error('Could not load products.');
        }

        const result = await response.json();

        const databaseProducts = Array.isArray(result.data)
          ? result.data
          : [];

        // Only show available products with a real MongoDB ID.
        const availableProducts = databaseProducts.filter(
          product =>
            product._id &&
            product.status === 'Available'
        );

        setProducts(availableProducts);

        console.log('Products from MongoDB:', availableProducts);

      } catch (error) {
        console.error(error);
        setErrorMessage(error.message);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  // Filter products by category.
  const filteredProducts = selectedCategory === 'All Products'
    ? products
    : products.filter(
        product => product.category === selectedCategory
      );

  // Format product price.
  const formatPrice = (price) => {
    return Number(price).toLocaleString('en-CA', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  // Open product details using its MongoDB ID.
  const getProductUrl = (product) => {
    const params = new URLSearchParams({
      productId: product._id,
      brand: product.brand,
      name: product.title,
      price: String(product.price),
      image: product.image,
      category: product.category
    });

    return `/product-details?${params.toString()}`;
  };

  return (
    <main className="shop-page">

      <section className="shop-heading">
        <h1>
          Discover <em>Luxury.</em>
        </h1>

        <p>
          Explore pre-loved designer pieces and find your next favorite.
        </p>
      </section>

      <section className="shop-content">

        <nav className="shop-categories">
          {categories.map(category => (
            <button
              key={category}
              className={
                selectedCategory === category ? 'active' : ''
              }
              type="button"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </nav>

        {loading && (
          <p>Loading products...</p>
        )}

        {errorMessage && (
          <p role="alert">{errorMessage}</p>
        )}

        {!loading && !errorMessage &&
          filteredProducts.length === 0 && (
            <p>No products found in this category.</p>
          )}

        <div className="shop-products">

          {filteredProducts.map(product => (

            <a
              href={getProductUrl(product)}
              className="shop-product-card"
              key={product._id}
            >

              <div className="shop-product-image">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.title}
                    onError={(event) => {
                      event.currentTarget.style.display = 'none';
                    }}
                  />
                ) : (
                  <span>Image not available</span>
                )}
              </div>

              <div className="shop-product-info">
                <h2>{product.brand}</h2>

                <p>{product.title}</p>

                <span>
                  ${formatPrice(product.price)} CAD
                </span>
              </div>

            </a>

          ))}

        </div>

      </section>

    </main>
  );
}

export default Shop;
