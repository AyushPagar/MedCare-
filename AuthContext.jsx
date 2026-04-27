.overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(15, 23, 42, 0.4);
  backdrop-filter: blur(4px);
  z-index: 1000;
  display: flex;
  justify-content: flex-end;
}

.tray {
  width: 100%;
  max-width: 450px;
  height: 100%;
  background-color: var(--surface);
  box-shadow: var(--shadow-lg);
  display: flex;
  flex-direction: column;
  animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
}

.header {
  padding: 24px;
  border-bottom: 1px solid var(--border);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.titleGroup {
  display: flex;
  align-items: center;
  gap: 12px;
}

.icon {
  color: var(--primary);
}

.header h2 {
  font-size: 1.5rem;
  font-family: 'Outfit', sans-serif;
}

.closeBtn {
  color: var(--text-muted);
  transition: var(--transition);
}

.closeBtn:hover {
  color: var(--text-main);
  transform: rotate(90deg);
}

.content {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
}

.empty {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  color: var(--text-muted);
}

.emptyIcon {
  opacity: 0.2;
  color: var(--primary);
}

.itemsList {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.item {
  display: flex;
  gap: 16px;
  align-items: center;
}

.itemImage {
  width: 80px;
  height: 80px;
  border-radius: var(--radius-md);
  object-fit: cover;
}

.itemInfo {
  flex: 1;
}

.itemInfo h4 {
  font-size: 1.1rem;
  margin-bottom: 4px;
  color: var(--text-main);
}

.itemPrice {
  color: var(--primary);
  font-weight: 700;
  margin-bottom: 12px;
}

.quantity {
  display: flex;
  align-items: center;
  gap: 16px;
  background-color: var(--background);
  width: fit-content;
  padding: 4px 12px;
  border-radius: var(--radius-full);
}

.quantity button {
  color: var(--text-muted);
  display: flex;
  align-items: center;
}

.quantity button:hover {
  color: var(--primary);
}

.footer {
  padding: 24px;
  border-top: 1px solid var(--border);
  background-color: var(--background);
}

.total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  font-size: 1.25rem;
  font-weight: 700;
}

.bookingBtn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 16px;
  font-size: 1.1rem;
}

@media (max-width: 480px) {
  .tray {
    max-width: 100%;
  }
}
