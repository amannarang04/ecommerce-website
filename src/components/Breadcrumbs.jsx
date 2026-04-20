import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Breadcrumbs.css';

const Breadcrumbs = ({ items }) => {
  return (
    <nav className="breadcrumbs">
      {items.map((item, idx) => (
        <div key={idx} className="breadcrumb-item">
          {item.href ? (
            <Link to={item.href}>{item.label}</Link>
          ) : (
            <span>{item.label}</span>
          )}
          {idx < items.length - 1 && <span className="separator">/</span>}
        </div>
      ))}
    </nav>
  );
};

export default Breadcrumbs;
