
import { useState } from 'react';
import './Shop.css';

const products = [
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

function Shop() {
  const initialCategory = new URLSearchParams(
    window.location.search
  ).get('category') || 'All Products';

  const [selectedCategory, setSelectedCategory] = useState(
    categories.includes(initialCategory) ? initialCategory : 'All Products'
  );

  const filteredProducts = selectedCategory === 'All Products'
    ? products
    : products.filter(
        (product) => product.category === selectedCategory
      );

  return (
    <main className="shop-page">
      <section className="shop-heading">
        <h1>
          Discover <em>Luxury.</em>
        </h1>
        <p>Explore pre-loved designer pieces and find your next favorite.</p>
      </section>

      <section className="shop-content">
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

        <div className="shop-products">
          {filteredProducts.map((product) => (
            <a
              href={`/product-details?brand=${encodeURIComponent(product.brand)}&name=${encodeURIComponent(product.name)}&price=${encodeURIComponent(product.price)}&image=${encodeURIComponent(product.image)}&category=${encodeURIComponent(product.category)}`}
              className="shop-product-card"
              key={product.brand}
            >
              <div className="shop-product-image">
                <img src={product.image} alt={product.name} />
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
