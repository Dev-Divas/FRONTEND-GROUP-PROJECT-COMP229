
import './ProductDetails.css';

function ProductDetails() {
  const params = new URLSearchParams(window.location.search);

  const product = {
    id: params.get('productId') || params.get('id'),
    brand: params.get('brand') || 'Hermès',
    name: params.get('name') || 'Hermes Kelly 28 Lizard Rouge Leather Sellier Handbag 1980s',
    price: params.get('price') || '16000',
    image: params.get('image') || '/images/bag-hermes.png',
    description: params.get('name') || 'Hermes Kelly 28 Lizard Rouge Leather Sellier Handbag 1980s'
  };

  const checkoutParams = new URLSearchParams({
    productId: product.id || '',
    brand: product.brand,
    name: product.name,
    price: product.price,
    image: product.image
  });

  const checkoutUrl = `/checkout?${checkoutParams.toString()}`;

  return (
    <main className="product-details-page">
      <div className="product-details-container">

        <div className="product-details-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-details-info">
          <h1>{product.brand}</h1>

          <h2>{product.name}</h2>

          <p className="product-details-price">
            ${product.price} CAD
          </p>

          <a href={checkoutUrl} className="buy-now-button">
            BUY NOW
          </a>

          <section className="product-description">
            <h3>Description</h3>
            <p>{product.description}</p>
          </section>

        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
