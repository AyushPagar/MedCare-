import React from 'react';
import styles from './About.module.css';

const About = () => {
  return (
    <div className={styles.aboutPage}>
      <div className="container">
        <div className="section-title">
          <span className="badge">Who We Are</span>
          <h2>Our Mission</h2>
          <p>Dedicated to providing world-class healthcare with empathy and excellence.</p>
        </div>

        <div className={styles.storySection}>
          <div className={styles.imageWrapper}>
            <img 
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80" 
              alt="Medical facility" 
            />
          </div>
          <div className={styles.textContent}>
            <h3>A Legacy of Healing</h3>
            <p>
              Founded in 2005, MedCare began with a singular goal: to make high-quality medical services accessible to everyone. Over the past two decades, we have evolved into a leading healthcare institution, serving over 1 million patients with integrity and care.
            </p>
            <p>
              We believe that healthcare is not just about treating symptoms, but about nurturing the whole person. Our state-of-the-art facilities and compassionate staff work tirelessly to ensure that every patient receives personalized attention and the most advanced treatments available.
            </p>
          </div>
        </div>

        <div className={styles.chefSection}>
          <div className={styles.textContent}>
            <h3>Our Medical Board</h3>
            <h4>Led by Dr. Elizabeth Chen, MD</h4>
            <p>
              Our team of specialists is led by world-renowned experts who are pioneers in their respective fields. With a focus on research-driven medicine and patient-centric care, we are redefining what a modern hospital experience looks like.
            </p>
            <p>
              "Medicine is a calling to serve humanity. At MedCare, we combine the precision of science with the warmth of human connection to create a truly healing environment." - Dr. Chen
            </p>
          </div>
          <div className={styles.imageWrapper}>
            <img 
              src="https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&w=600&q=80" 
              alt="Doctor" 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
