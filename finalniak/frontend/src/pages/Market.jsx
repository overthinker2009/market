import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';
import styles from './Market.module.css';

export default function Market() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);   // ⬅ categories list
    const [q, setQ] = useState('');
    const [selectedCategory, setSelectedCategory] = useState(''); // ⬅ filter value

    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, []);

    async function fetchProducts(category = '', search = '') {
        const params = new URLSearchParams();
        if (category) params.append('category', category);
        if (search) params.append('search', search);

        const res = await api.get(`/products?${params.toString()}`);
        setProducts(res.data);
    }

    async function fetchCategories() {
        const res = await api.get('/products/meta/categories/all');
        setCategories(res.data);
    }

    async function handleAdd(productId) {
        await api.post('/cart/add', { productId, qty: 1 });
        alert('Added to cart');
    }

    function handleSearch(e) {
        e.preventDefault();
        fetchProducts(selectedCategory, q);
    }

    function handleCategoryChange(e) {
        const cat = e.target.value;
        setSelectedCategory(cat);

        fetchProducts(cat, q);
    }

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>Market</h2>

            <form onSubmit={handleSearch} className={styles.searchForm}>
                <input
                    className={styles.searchInput}
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Search products..."
                />
                <select
                    className={styles.categorySelect}
                    value={selectedCategory}
                    onChange={handleCategoryChange}
                >
                    <option value="">All Categories</option>
                    {categories.map((c) => (
                        <option key={c._id} value={c._id}>{c.name}</option>
                    ))}
                </select>
                <button className={styles.searchButton}>Search</button>
            </form>

            <div className={styles.grid}>
                {products.map((p) => (
                    <ProductCard key={p._id} product={p} onAdd={handleAdd} />
                ))}
            </div>
        </div>
    );
}
