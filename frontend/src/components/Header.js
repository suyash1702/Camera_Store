import React, { useState } from 'react';
import './Header.css';

const Header = () => {
  const [activeMenu, setActiveMenu] = useState(null);

  const menuItems = [
    {
      name: 'Cameras',
      submenu: [
        { name: 'DSLR Cameras', link: '#' },
        { name: 'Mirrorless Cameras', link: '#' },
        { name: 'Film Cameras', link: '#' },
        { name: 'Action Cameras', link: '#' },
        { name: 'Instant Cameras', link: '#' }
      ]
    },
    {
      name: 'Lenses',
      submenu: [
        { name: 'Canon Lenses', link: '#' },
        { name: 'Nikon Lenses', link: '#' },
        { name: 'Sony Lenses', link: '#' },
        { name: 'Fujifilm Lenses', link: '#' },
        { name: 'Wide Angle Lenses', link: '#' },
        { name: 'Telephoto Lenses', link: '#' }
      ]
    },
    {
      name: 'Accessories',
      submenu: [
        { name: 'Camera Bags', link: '#' },
        { name: 'Tripods', link: '#' },
        { name: 'Memory Cards', link: '#' },
        { name: 'Batteries & Chargers', link: '#' },
        { name: 'Filters', link: '#' },
        { name: 'Flash Units', link: '#' }
      ]
    },
    {
      name: 'Brands',
      submenu: [
        { name: 'Canon', link: '#' },
        { name: 'Nikon', link: '#' },
        { name: 'Sony', link: '#' },
        { name: 'Fujifilm', link: '#' },
        { name: 'Panasonic', link: '#' },
        { name: 'Olympus', link: '#' }
      ]
    }
  ];

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <span className="logo-placeholder">📷 Camera Store</span>
        </div>
        
        <nav className="nav">
          <ul className="nav-list">
            {menuItems.map((item, index) => (
              <li
                key={index}
                className="nav-item"
                onMouseEnter={() => setActiveMenu(index)}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <button type="button" className="nav-link">
                  {item.name}
                </button>
                {activeMenu === index && (
                  <div className="mega-menu">
                    <div className="mega-menu-content">
                      <div className="mega-menu-grid">
                        {item.submenu.map((subItem, subIndex) => (
                          <button
                            key={subIndex}
                            type="button"
                            className="mega-menu-item"
                          >
                            {subItem.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <button className="icon-btn">🔍</button>
          <button className="icon-btn">🛒</button>
          <button className="icon-btn">👤</button>
        </div>
      </div>
    </header>
  );
};

export default Header;

