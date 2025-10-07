import React from 'react';
import { Link } from 'react-router-dom';
import styles from './ProductCard.module.css';

export default function ProductCard({ product, onAdd }) {
    return (
        <div className={styles.card}>
            <Link to={`/product/${product._id}`} className={styles.link}>
                <img 
                    className={styles.image}
                    src={product.images?.[0] ? `http://localhost:5000${product.images[0]}` : 'https://via.placeholder.com/200'} 
                    alt={product.name} 
                />
                <h4 className={styles.title}>{product.name}</h4>
            </Link>
            <p className={styles.price}>${product.price}</p>
            <button className={styles.button} onClick={() => onAdd(product._id)}>
                Add to Cart
            </button>
        </div>
    );
}