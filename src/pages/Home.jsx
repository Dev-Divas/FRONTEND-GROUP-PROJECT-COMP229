
import './Home.css';

const categories = [
  { name: 'Bags', image: '/images/category-bags.png' },
  { name: 'Clothing', image: '/images/category-clothing.png' },
  { name: 'Shoes', image: '/images/category-shoes.png' },
  { name: 'Accessories', image: '/images/category-accessories.png' }
];

const products = [
  {
    brand: 'Chanel',
    name: 'Chanel White Quilted Calfskin Medium Hobo Shoulder Bag',
    price: '2.750,00 CAD',
    image: '/images/bag-chanel.png',
    category: 'Bags'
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
    brand: 'Fendi',
    name: 'Fendi Beige/White Woven Leather Trim Zucca Raffia Baguette',
    price: '2.890,00 CAD',
    image: '/images/bag-fendibaguette.png',
    category: 'Bags'
  }
];

function Home() {
  return (
    <main className="home">

      {/* Entrupy */}
          <section className="entrupy-section">
            <h2>ENTRUPY</h2>
            <span>CERTIFIED</span>
          </section>

      {/* hero section */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            Luxury Finds.<br />
            <em>Second Lives.</em>
          </h1>

          <p>
            Your favorite designer pieces are ready for their next chapter.<br />
            Discover pre-loved luxury from iconic brands, all in one place.
          </p>

          <a href="/shop" className="hero-button">
            EXPLORE COLLECTION
          </a>
        </div>

        <div className="hero-image">
          <img
            src="/images/home-hero.png"
            alt="Luxury fashion and designer handbag"
          />
        </div>
      </section>

      {/* shop by category */}
      <section className="categories-section">
        <h2>Shop by Category</h2>

        <div className="categories-grid">
          {categories.map((category) => (
            <a
              href={`/shop?category=${encodeURIComponent(category.name)}`}
              className="category-card"
              key={category.name}
              aria-label={category.name}
            >
              <img src={category.image} alt={category.name} />
              <span>{category.name}</span>
            </a>
          ))}
        </div>
      </section>

      {/* featured finds */}
      <section className="featured-section">
        <h2>Featured Finds</h2>

        <div className="products-grid">
          {products.map((product) => (
            <a
              href={`/product-details?brand=${encodeURIComponent(product.brand)}&name=${encodeURIComponent(product.name)}&price=${encodeURIComponent(product.price)}&image=${encodeURIComponent(product.image)}&category=${encodeURIComponent(product.category)}`}
              className="product-card"
              key={product.brand}
            >
              <div className="product-image">
                <img src={product.image} alt={product.name} />
              </div>

              <div className="product-info">
                <h3>{product.brand}</h3>
                <p>{product.name}</p>
                <span>{product.price}</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* start selling */}
      <section className="sell-section">
        <h2>Have Something Worth Passing On?</h2>

        <p>
          Give your designer pieces a new home. Sell with REFETCH
          and let your next chapter begin
        </p>

        <a href="/login" className="sell-button">
          START SELLING
        </a>
      </section>

    </main>
  );
}

export default Home;
