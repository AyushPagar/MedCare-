.hero {
  min-height: calc(100vh - 80px);
  display: flex;
  align-items: center;
  padding: 60px 0;
  position: relative;
  overflow: hidden;
}

.heroContainer {
  display: flex;
  align-items: center;
  gap: 60px;
}

.heroContent {
  flex: 1;
  z-index: 1;
}

.badge {
  display: inline-block;
  padding: 8px 16px;
  background-color: rgba(14, 165, 233, 0.1);
  color: var(--primary);
  border-radius: var(--radius-full);
  font-weight: 600;
  margin-bottom: 24px;
}

.heroTitle {
  font-size: 4.5rem;
  margin-bottom: 24px;
  line-height: 1.1;
}

.heroTitle span {
  color: var(--primary);
}

.heroSubtitle {
  font-size: 1.25rem;
  color: var(--text-muted);
  margin-bottom: 40px;
  max-width: 500px;
}

.heroActions {
  display: flex;
  gap: 20px;
  margin-bottom: 48px;
}

.stats {
  display: flex;
  gap: 32px;
}

.statItem {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.stars {
  display: flex;
  gap: 4px;
}

.statItem p {
  color: var(--text-muted);
  font-weight: 500;
}

.heroImageContainer {
  flex: 1;
  position: relative;
  height: 600px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.imageBlob {
  position: absolute;
  width: 120%;
  height: 120%;
  background-color: var(--primary);
  border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
  animation: morph 8s ease-in-out infinite alternate;
  opacity: 0.05;
  z-index: 0;
}

@keyframes morph {
  0% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
  100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
}

.heroImage {
  width: 90%;
  height: 90%;
  object-fit: cover;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  z-index: 1;
  border: 4px solid var(--surface);
}

.floatingCard {
  position: absolute;
  bottom: 15%;
  left: -5%;
  background-color: var(--surface);
  padding: 20px;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-lg);
  display: flex;
  align-items: center;
  gap: 16px;
  z-index: 2;
  animation: float 4s ease-in-out infinite;
}

@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-15px); }
  100% { transform: translateY(0px); }
}

.floatingCard h4 {
  font-size: 1rem;
  margin-bottom: 4px;
  color: var(--text-main);
}

.floatingCard p {
  color: var(--text-muted);
  font-size: 0.85rem;
}

/* Featured Section */
.featured {
  padding: 100px 0;
  background-color: var(--surface);
}

.featuresGrid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px;
}

.featureCard {
  padding: 48px 32px;
  border-radius: var(--radius-lg);
  background-color: var(--background);
  text-align: left;
  transition: var(--transition);
  border: 1px solid var(--border);
}

.featureCard:hover {
  transform: translateY(-10px);
  box-shadow: var(--shadow-lg);
  border-color: var(--primary);
}

.featureIcon {
  margin-bottom: 24px;
  display: inline-flex;
  padding: 16px;
  background-color: rgba(14, 165, 233, 0.1);
  border-radius: var(--radius-md);
  color: var(--primary);
}

.featureCard h3 {
  font-size: 1.5rem;
  margin-bottom: 16px;
  color: var(--text-main);
}

.featureCard p {
  color: var(--text-muted);
}

/* Doctors Section */
.doctors {
  padding: 100px 0;
  background-color: var(--background);
}

.doctorsGrid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
  margin-top: 48px;
}

.doctorCard {
  background-color: var(--surface);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-md);
  border: 1px solid var(--border);
  transition: var(--transition);
}

.doctorCard:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-lg);
  border-color: var(--primary);
}

.doctorImage {
  position: relative;
  height: 300px;
  overflow: hidden;
}

.doctorImage img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: var(--transition);
}

.doctorCard:hover .doctorImage img {
  transform: scale(1.05);
}

.doctorBadge {
  position: absolute;
  top: 16px;
  right: 16px;
  background-color: #10B981;
  color: white;
  padding: 6px 12px;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 6px;
  z-index: 1;
}

.doctorInfo {
  padding: 24px;
  text-align: center;
}

.doctorInfo h3 {
  font-size: 1.25rem;
  margin-bottom: 4px;
  color: var(--text-main);
}

.specialty {
  display: block;
  color: var(--primary);
  font-weight: 600;
  font-size: 0.9rem;
  margin-bottom: 12px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.doctorRating {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 20px;
  font-size: 0.9rem;
  color: var(--text-muted);
}

@media (max-width: 1024px) {
  .doctorsGrid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .doctorsGrid {
    grid-template-columns: 1fr;
  }
}

/* Banner Section */
.banner {
  background: linear-gradient(rgba(14, 165, 233, 0.9), rgba(37, 99, 235, 0.9)), url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1920&q=80') center/cover;
  padding: 120px 0;
  text-align: center;
  color: white;
}

.bannerContent {
  max-width: 700px;
  margin: 0 auto;
}

.bannerContent h2 {
  font-size: 3.5rem;
  margin-bottom: 16px;
}

.bannerContent p {
  font-size: 1.25rem;
  margin-bottom: 40px;
  opacity: 0.9;
}

@media (max-width: 1024px) {
  .heroTitle {
    font-size: 3.5rem;
  }
  .heroContainer {
    flex-direction: column;
    text-align: center;
  }
  .heroSubtitle {
    margin: 0 auto 40px auto;
  }
  .heroActions {
    justify-content: center;
  }
  .stats {
    justify-content: center;
  }
  .featuresGrid {
    grid-template-columns: repeat(2, 1fr);
  }
  .heroImageContainer {
    height: 400px;
  }
}

@media (max-width: 768px) {
  .heroTitle {
    font-size: 2.5rem;
  }
  .heroImageContainer {
    display: none;
  }
  .featuresGrid {
    grid-template-columns: 1fr;
  }
}


