.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 80px;
  background-color: rgba(var(--surface-rgb), 0.8);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  z-index: 1000;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  transition: var(--transition);
}

/* We need to define surface-rgb in index.css for the rgba to work, or just use a solid color if not defined. Let's use solid for now with opacity */
.navbar {
  background-color: var(--surface);
  box-shadow: var(--shadow-sm);
}

.navContainer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.logo {
  font-family: 'Playfair Display', serif;
  font-size: 1.75rem;
  font-weight: 800;
  color: var(--text-main);
  text-decoration: none;
}

.logo span {
  color: var(--primary);
}

.navLinks {
  display: flex;
  gap: 32px;
}

.navLinks a {
  font-weight: 500;
  color: var(--text-muted);
  text-decoration: none;
  transition: var(--transition);
  position: relative;
}

.navLinks a:hover, .navLinks a.active {
  color: var(--primary);
}

.navLinks a::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background-color: var(--primary);
  transition: var(--transition);
}

.navLinks a.active::after {
  width: 100%;
}

.navActions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.iconBtn {
  color: var(--text-main);
  padding: 8px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.iconBtn:hover {
  background-color: var(--border);
}

.cartBtn {
  position: relative;
  color: var(--text-main);
  padding: 8px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cartBtn:hover {
  background-color: var(--border);
}

.cartBadge {
  position: absolute;
  top: 0;
  right: 0;
  background-color: var(--primary);
  color: white;
  font-size: 0.75rem;
  font-weight: 700;
  width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transform: translate(25%, -25%);
}

.mobileMenuBtn {
  display: none;
  color: var(--text-main);
}

@media (max-width: 768px) {
  .navLinks {
    display: none;
  }
  .mobileMenuBtn {
    display: block;
  }
}
