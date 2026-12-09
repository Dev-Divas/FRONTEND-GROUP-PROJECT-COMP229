


import { useState, useEffect } from 'react';
import './ProductDetails.css';

function ProductDetails() {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id');

<<<<<<< Updated upstream
  const product = {
    id: params.get('productId'),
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
=======
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchProduct() {
      try {
        if (!productId) {
          throw new Error('Product ID was not provided.');
        }

        const response = await fetch(
          `http://localhost:3000/api/products/${productId}`
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || 'Product not found.');
        }

        setProduct(result.data);
      } catch (error) {
        console.log(error);
        setError('Unable to load product details.');
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [productId]);

  function formatPrice(price) {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD'
    }).format(price);
  }

  if (loading) {
    return <main className="product-details-page">
      <p>Loading product details...</p>
    </main>;
  }

  if (error || !product) {
    return <main className="product-details-page">
      <p>{error || 'Product not found.'}</p>
      <a href="/shop">Back to Shop</a>
    </main>;
  }

  const checkoutUrl = `/checkout?id=${product._id}`;
>>>>>>> Stashed changes

  return (
    <main className="product-details-page">
      <div className="product-details-container">

        <div className="product-details-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="product-details-info">
          <h1>{product.brand}</h1>

          <h2>{product.title}</h2>

          <p className="product-details-price">
<<<<<<< Updated upstream
            ${product.price} CAD
=======
            {formatPrice(product.price)}
>>>>>>> Stashed changes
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
