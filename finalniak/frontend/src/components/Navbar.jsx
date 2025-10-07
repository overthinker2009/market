import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import styles from './Navbar.module.css';

export default function Navbar() {
    const { user, logout } = useContext(AuthContext);
    
    return (
        <nav className={styles.nav}>
            <Link to="/" className={styles.link}>Market</Link>
            <Link to="/cart" className={styles.link}>Cart</Link>
            
            {!user ? (
                <>
                    <Link to="/login" className={styles.link}>Login</Link>
                    <Link to="/register" className={styles.link}>Register</Link>
                </>
            ) : (
                <>
                    {user.isAdmin && <Link to="/admin" className={styles.link}>Admin</Link>}
                    <Link to="/address" className={styles.link}>Add Address</Link>
                    <button onClick={logout} className={styles.logoutButton}>Logout</button>
                </>
            )}
        </nav>
    );
}