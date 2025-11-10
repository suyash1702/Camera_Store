import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Categories.css';

const Categories = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const apiBaseUrl = process.env.REACT_APP_API_URL;
        const categoriesEndpoint = apiBaseUrl
          ? `${apiBaseUrl.replace(/\/$/, '')}/api/categories`
          : '/api/categories';
        const response = await axios.get(categoriesEndpoint);
        setCategories(response.data);
      } catch (error) {
        setCategories([
          {
            _id: '1',
            name: 'DSLR Cameras',
            image: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=600',
            description: 'Professional DSLR cameras for every photographer'
          },
          {
            _id: '2',
            name: 'Lenses',
            image: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=600',
            description: 'High-quality lenses for all camera types'
          },
          {
            _id: '3',
            name: 'Accessories',
            image: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=600',
            description: 'Essential accessories for photography'
          }
        ]);
      }
    };

    fetchCategories();
  }, []);

  return (
    <section className="categories">
      <div className="container">
        <h2 className="section-title">Shop by Category</h2>
        <div className="categories-grid">
          {categories.map((category) => (
            <div key={category._id} className="category-card">
              <div className="category-image">
                <img src={category.image} alt={category.name} />
                <div className="category-overlay"></div>
              </div>
              <div className="category-content">
                <h3 className="category-name">{category.name}</h3>
                <p className="category-description">{category.description}</p>
                <button className="category-btn">Explore</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;

