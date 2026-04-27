import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Activity, ShieldCheck, Clock, UserCheck } from 'lucide-react';
import styles from './Home.module.css';

const Home = () => {
  const doctors = [
    {
      name: "Dr. Sarah Johnson",
      specialty: "Cardiologist",
      image: "https://images.unsplash.com/photo-1559839734-2b71f1539127?auto=format&fit=crop&w=400&q=80",
      rating: 4.9
    },
    {
      name: "Dr. Michael Chen",
      specialty: "Neurologist",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80",
      rating: 4.8
    },
    {
      name: "Dr. Elena Rodriguez",
      specialty: "Pediatrician",
      image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=400&q=80",
      rating: 5.0
    }
  ];

  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroContainer}`}>
          <div className={styles.heroContent}>
            <span className={styles.badge}>Your Health, Our Priority</span>
            <h1 className={styles.heroTitle}>
              Compassionate Care <br />
              for a <span className="text-gradient">Healthier</span> You.
            </h1>
            <p className={styles.heroSubtitle}>
              Access world-class medical services, expert doctors, and advanced healthcare technology all in one place. Your journey to wellness starts here.
            </p>
            <div className={styles.heroActions}>
              <Link to="/services" className="btn btn-primary">
                Book an Appointment <ArrowRight size={20} />
              </Link>
              <Link to="/about" className="btn btn-outline">
                Our Mission
              </Link>
            </div>
            
            <div className={styles.stats}>
              <div className={styles.statItem}>
                <div className={styles.stars}>
                  <Star fill="#0EA5E9" color="#0EA5E9" size={20} />
                  <Star fill="#0EA5E9" color="#0EA5E9" size={20} />
                  <Star fill="#0EA5E9" color="#0EA5E9" size={20} />
                  <Star fill="#0EA5E9" color="#0EA5E9" size={20} />
                  <Star fill="#0EA5E9" color="#0EA5E9" size={20} />
                </div>
                <p>4.9/5 from 10k+ Happy Patients</p>
              </div>
            </div>
          </div>
          <div className={styles.heroImageContainer}>
            <div className={styles.imageBlob}></div>
            <img 
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80" 
              alt="Medical Professional" 
              className={styles.heroImage}
            />
            
            <div className={styles.floatingCard}>
              <Activity size={24} color="#0EA5E9" />
              <div>
                <h4>Live Health Tracking</h4>
                <p>Monitor your vitals 24/7</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className={styles.featured}>
        <div className="container">
          <div className="section-title">
            <span className="badge">Why MedCare</span>
            <h2>Excellence in Healthcare</h2>
            <p>We combine expertise with empathy to provide the best healthcare experience.</p>
          </div>
          
          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}><ShieldCheck size={32} color="#0EA5E9" /></div>
              <h3>Certified Experts</h3>
              <p>Our team consists of world-renowned specialists across all medical fields.</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}><Activity size={32} color="#0EA5E9" /></div>
              <h3>Modern Technology</h3>
              <p>We use state-of-the-art diagnostic and treatment equipment for precise care.</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}><Clock size={32} color="#0EA5E9" /></div>
              <h3>24/7 Support</h3>
              <p>Our emergency and consultation services are available around the clock.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section className={styles.doctors}>
        <div className="container">
          <div className="section-title">
            <span className="badge">Specialists</span>
            <h2>Meet Our Expert Doctors</h2>
            <p>Consult with our board-certified specialists for personalized treatment.</p>
          </div>

          <div className={styles.doctorsGrid}>
            {doctors.map((doc, index) => (
              <div key={index} className={styles.doctorCard}>
                <div className={styles.doctorImage}>
                  <img src={doc.image} alt={doc.name} />
                  <div className={styles.doctorBadge}><UserCheck size={14} /> Available</div>
                </div>
                <div className={styles.doctorInfo}>
                  <h3>{doc.name}</h3>
                  <span className={styles.specialty}>{doc.specialty}</span>
                  <div className={styles.doctorRating}>
                    <Star size={14} fill="#F59E0B" color="#F59E0B" />
                    <span>{doc.rating} Rating</span>
                  </div>
                  <button className="btn btn-outline btn-sm">View Profile</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Banner Section */}
      <section className={styles.banner}>
        <div className={styles.bannerContent}>
          <h2>Ready to consult?</h2>
          <p>Get a free first consultation for new members. Join our community today.</p>
          <Link to="/services" className="btn btn-primary">Book an Appointment Now</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
