import React from 'react';
import { Plus, Clock, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import styles from './ServiceCard.module.css';

const ServiceCard = ({ item }) => {
  const { addToCart } = useCart();

  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img src={item.image} alt={item.name} className={styles.image} />
        <div className={styles.categoryBadge}>{item.category}</div>
      </div>
      
      <div className={styles.content}>
        <div className={styles.header}>
          <h3 className={styles.title}>{item.name}</h3>
          <div className={styles.rating}>
            <Star size={14} fill="#FFB800" color="#FFB800" />
            <span>{item.rating || '4.8'}</span>
          </div>
        </div>
        
        <p className={styles.description}>{item.description}</p>
        
        <div className={styles.meta}>
          <div className={styles.duration}>
            <Clock size={16} />
            <span>{item.duration || '30-45 mins'}</span>
          </div>
          <div className={styles.price}>
            ₹{item.price}
          </div>
        </div>
        
        <button 
          className={styles.addBtn}
          onClick={() => addToCart(item)}
        >
          <Plus size={20} />
          <span>Add to Booking</span>
        </button>
      </div>
    </div>
  );
};

export default ServiceCard;
