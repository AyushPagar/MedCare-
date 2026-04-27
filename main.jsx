import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HeartPulse, Moon, Sun, Menu as MenuIcon, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import styles from './Navbar.module.css';

const Navbar = ({ theme, toggleTheme }) => {
  const { cartCount, setIsCartOpen } = useCart();
  const { user } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`${styles.navbar} glass`}>
      <div className={`container ${styles.navContainer}`}>
        <Link to="/" className={styles.logo}>
          Med<span>Care</span>
        </Link>

        <div className={styles.navLinks}>
          <Link to="/" className={isActive('/') ? styles.active : ''}>Home</Link>
          <Link to="/services" className={isActive('/services') ? styles.active : ''}>Services</Link>
          <Link to="/about" className={isActive('/about') ? styles.active : ''}>About</Link>
          <Link to="/contact" className={isActive('/contact') ? styles.active : ''}>Contact</Link>
        </div>

        <div className={styles.navActions}>
          {user ? (
            <Link to="/dashboard" className={styles.iconBtn} aria-label="Dashboard">
              <User size={20} className={styles.activeIcon} />
            </Link>
          ) : (
            <Link to="/login" className={styles.iconBtn} aria-label="Sign in">
              <User size={20} />
            </Link>
          )}
          <button onClick={toggleTheme} className={styles.iconBtn} aria-label="Toggle theme">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          
          <button 
            className={styles.cartBtn} 
            onClick={() => setIsCartOpen(true)}
            aria-label="Open tray"
          >
            <HeartPulse size={20} />
            {cartCount > 0 && <span className={styles.cartBadge}>{cartCount}</span>}
          </button>

          <button className={styles.mobileMenuBtn}>
            <MenuIcon size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
