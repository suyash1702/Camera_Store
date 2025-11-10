import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './FeaturedProducts.css';

const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);

  const formatPrice = (value) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const apiBaseUrl = process.env.REACT_APP_API_URL;
        const productsEndpoint = apiBaseUrl
          ? `${apiBaseUrl.replace(/\/$/, '')}/api/products`
          : '/api/products';
        const response = await axios.get(productsEndpoint);
        setProducts(response.data.slice(0, 4));
      } catch (error) {
        setProducts([
          {
            _id: '1',
            name: 'Canon EOS R5',
            price: 325000,
            image: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=500',
            category: 'Cameras',
            featured: true
          },
          {
            _id: '2',
            name: 'Sony A7 IV',
            price: 210000,
            image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500',
            category: 'Cameras',
            featured: true
          },
          {
            _id: '3',
            name: 'Nikon Z9',
            price: 460000,
            image: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=500',
            category: 'Cameras',
            featured: true
          },
          {
            _id: '4',
            name: 'Fujifilm X-T5',
            price: 140000,
            image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500',
            category: 'Cameras',
            featured: true
          }
        ]);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section className="featured-products">
      <div className="container">
        <h2 className="section-title">Featured Products</h2>
        <div className="products-grid">
          {products.map((product) => (
            <div key={product._id} className="product-card">
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <div className="product-badge">Featured</div>
              </div>
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-category">{product.category}</p>
                <div className="product-footer">
                  <span className="product-price">{formatPrice(product.price)}</span>
                  <button className="product-btn">Add to Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;

