
import { useEffect, useState } from 'react';
import './Shop.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// Original 8 products - kept unchanged
const originalProducts = [
  {
    brand: 'Miu Miu',
    name: 'Miu Miu Cotton fleece zipper jacket',
    price: '3.700,00 CAD',
    image: '/images/jacket-miumiu.png',
    category: 'Clothing'
  },
  {
    brand: 'Gucci',
    name: 'Gucci Shield Wrap Metal Arms Rimless Sunglasses',
    price: '270,00 CAD',
    image: '/images/sunglasses-gucci.png',
    category: 'Accessories'
  },
  {
    brand: 'René Caovilla',
    name: 'Pink René Caovilla pointed-toe slingback heels',
    price: '450,00 CAD',
    image: '/images/shoes-renecaovilla.png',
    category: 'Shoes'
  },
  {
    brand: 'Claudie Pierlot',
    name: 'Claudie Pierlot Chocolate-coloured Swing trainers',
    price: '370,00 CAD',
    image: '/images/shoes-claudiepierlot.png',
    category: 'Shoes'
  },
  {
    brand: 'Fendi',
    name: 'Fendi Beige/White Woven Leather Trim Zucca Raffia Baguette',
    price: '2.890,00 CAD',
    image: '/images/bag-fendibaguette.png',
    category: 'Bags'
  },
  {
    brand: 'Hermès',
    name: 'Hermes Kelly 28 Lizard Rouge Leather Sellier Handbag 1980s',
    price: '16.000,00 CAD',
    image: '/images/bag-hermes.png',
    category: 'Bags'
  },
  {
    brand: 'Chanel',
    name: 'Chanel White Quilted Calfskin Medium Hobo Shoulder Bag',
    price: '2.750,00 CAD',
    image: '/images/bag-chanel.png',
    category: 'Bags'
  },
  {
    brand: 'Bottega Veneta',
    name: 'Bottega Veneta Small Ciao Ciao Top Handle Two Way',
    price: '3.200,00 CAD',
    image: '/images/bag-bottegaveneta.png',
    category: 'Bags'
  }
];

const categories = [
  'All Products',
  'Bags',
  'Clothing',
  'Shoes',
  'Accessories'
];

// Normalize names so capitalization and punctuation
// do not cause duplicate products.
const normalizeText = (value) => {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
};

function Shop() {
  const initialCategory = new URLSearchParams(
    window.location.search
  ).get('category') || 'All Products';

  const [selectedCategory, setSelectedCategory] = useState(
    categories.includes(initialCategory)
      ? initialCategory
      : 'All Products'
  );

  const [databaseProducts, setDatabaseProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  // Load products from MongoDB
  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        setErrorMessage('');

        const response = await fetch(`${API}/products`, {
          cache: 'no-store'
        });

        if (!response.ok) {
          throw new Error('Could not load products from the server.');
        }

        const result = await response.json();

        console.log('Products from MongoDB:', result.data);

        const products = Array.isArray(result.data)
          ? result.data
          : [];

        const dbProducts = products
          .filter(product =>
            String(product.status || 'Available').toLowerCase() === 'available'
          )
          .map(product => ({
            _id: product._id,
            brand: product.brand || 'Unknown Brand',
            name: product.title || 'Untitled Product',
            price: `${Number(product.price || 0).toLocaleString('en-CA', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            })} CAD`,
            image: product.image || '',
            category: product.category || 'All Products'
          }));

        // Remove repeated MongoDB records by ID
        const uniqueDatabaseProducts = Array.from(
          new Map(
            dbProducts.map(product => [product._id, product])
          ).values()
        );

        setDatabaseProducts(uniqueDatabaseProducts);

      } catch (error) {
        console.error('Error loading MongoDB products:', error);
        setErrorMessage(error.message);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  // Remove MongoDB products that already exist
  // in the original 8 hardcoded products.
  // Add MongoDB IDs to the original 8 products
const originalProductsWithIds = originalProducts.map(originalProduct => {
  const matchingProduct = databaseProducts.find(dbProduct =>
    normalizeText(dbProduct.brand) === normalizeText(originalProduct.brand) &&
    normalizeText(dbProduct.name) === normalizeText(originalProduct.name)
  );

  return {
    ...originalProduct,
    _id: matchingProduct?._id
  };
});

// Keep only new products from MongoDB
const filteredDatabaseProducts = databaseProducts.filter(dbProduct =>
  !originalProducts.some(originalProduct =>
    normalizeText(originalProduct.brand) === normalizeText(dbProduct.brand) &&
    normalizeText(originalProduct.name) === normalizeText(dbProduct.name)
  )
);

// Show the original 8 products plus new database products
const allProducts = [
  ...originalProductsWithIds,
  ...filteredDatabaseProducts
];

  // Filter by category
  const filteredProducts = selectedCategory === 'All Products'
    ? allProducts
    : allProducts.filter(
        product => product.category === selectedCategory
      );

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
              className={selectedCategory === category ? 'active' : ''}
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

        {!loading && filteredProducts.length === 0 && (
          <p>No products found in this category.</p>
        )}

        <div className="shop-products">
          {filteredProducts.map((product, index) => (
            <a
              href={`/product-details?productId=${encodeURIComponent(product._id || '')}&brand=${encodeURIComponent(product.brand)}&name=${encodeURIComponent(product.name)}&price=${encodeURIComponent(product.price)}&image=${encodeURIComponent(product.image)}&category=${encodeURIComponent(product.category)}`}
              className="shop-product-card"
              key={
                product._id ||
                `${product.brand}-${product.name}-${index}`
              }
            >

              <div className="shop-product-image">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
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
                <p>{product.name}</p>
                <span>{product.price}</span>
              </div>

            </a>
          ))}
        </div>

      </section>
    </main>
  );
}

export default Shop;
