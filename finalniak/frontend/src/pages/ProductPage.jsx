import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import styles from './ProductPage.module.css';

export default function ProductPage() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);

    useEffect(() => {
        api.get(`/products/${id}`).then((res) => setProduct(res.data));
    }, [id]);

    async function addToCart() {
        await api.post('/cart/add', { productId: id, qty: 1 });
        alert('Added to cart');
    }

    if (!product) return <div className={styles.loading}>Loading...</div>;

    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <div className={styles.imageSection}>
                    <img 
                        className={styles.image}
                        src={product.images?.[0] ? `http://localhost:5000${product.images[0]}` : 'https://via.placeholder.com/300'} 
                        alt={product.name}
                    />
                </div>
                
                <div className={styles.details}>
                    <h2 className={styles.title}>{product.name}</h2>
                    <p className={styles.description}>{product.description}</p>
                    <p className={styles.price}>${product.price}</p>
                    <button className={styles.addButton} onClick={addToCart}>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
}