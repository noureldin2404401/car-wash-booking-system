/**
 * Main JavaScript File (Global Utils & Sticky Nav)
 * AutoWash Pro System
 */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  seedInitialData();
  highlightActiveLink();
});
// Sticky Navigation Bar on Scroll (Member 1 task implementation)
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}
// Mobile Menu Toggle
function initMobileMenu() {
  const toggleBtn = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const icon = toggleBtn.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-xmark');
      }
    });
  }
}
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
// Seed initial localStorage items for services & bookings if not present
function seedInitialData() {
  if (!localStorage.getItem('autowash_services')) {
    const defaultServices = [
      {
        id: 'srv_1',
        name: 'Express Exterior Wash',
        category: 'Basic',
        price: 25.00,
        duration: '20 mins',
        description: 'Includes hand wash, wheel cleaning, spot-free rinse, and high-velocity air dry.',
        features: ['Hand Wash & Drying', 'Wheel & Rim Cleaning', 'Tire Shine', 'Exterior Window Polish'],
        popular: false,
        active: true
      },
      {
        id: 'srv_2',
        name: 'Deluxe Interior & Exterior',
        category: 'Premium',
        price: 55.00,
        duration: '45 mins',
        description: 'Complete inside and out deep clean with dash treatment and premium carnauba wax.',
        features: ['All Express Wash Services', 'Full Interior Vacuuming', 'Dashboard & Console Polish', 'Carnauba Hand Wax'],
        popular: true,
        active: true
      },
      { id: 'srv_3',
        name: 'VIP Ultimate Ceramic Detail',
        category: 'VIP',
        price: 110.00,
        duration: '90 mins',
        description: 'Showroom finish with ceramic coating protection, leather conditioning, and engine bay wash.',
        features: ['All Deluxe Services', 'Hydrophobic Ceramic Shield', 'Leather Seat Conditioning', 'Engine Bay Detailing'],
        popular: false,
        active: true
      }
    ];
    localStorage.setItem('autowash_services', JSON.stringify(defaultServices));
  }
  if (!localStorage.getItem('autowash_bookings')) {
    const defaultBookings = [
      {
        id: 'BK-1001',
        customerName: 'Alex Morgan',
        email: 'alex.m@example.com',
        phone: '5551234567',
        serviceName: 'Deluxe Interior & Exterior',
        price: 55.00,
        date: '2026-07-28',
        time: '10:00 AM',
        vehicle: 'Sedan',
        status: 'Confirmed'
      },
      { id: 'BK-1002',
        customerName: 'Sarah Jenkins',
        email: 's.jenkins@example.com',
        phone: '5559876543',
        serviceName: 'VIP Ultimate Ceramic Detail',
        price: 110.00,
        date: '2026-07-29',
        time: '02:30 PM',
        vehicle: 'SUV',
        status: 'Pending'
      },
      {
        id: 'BK-1003',
        customerName: 'Michael Brown',
        email: 'mbrown@example.com',
        phone: '5554443322',
        serviceName: 'Express Exterior Wash',
        price: 25.00,
        date: '2026-07-30',
        time: '11:15 AM',
        vehicle: 'Hatchback',
        status: 'Completed'
      }
    ];
    localStorage.setItem('autowash_bookings', JSON.stringify(defaultBookings));
  }
}
// Global Toast Notification Helper
function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  let iconClass = 'fa-circle-info';
  if (type === 'success') iconClass = 'fa-circle-check';
  if (type === 'danger') iconClass = 'fa-triangle-exclamation';
  if (type === 'warning') iconClass = 'fa-circle-exclamation';
  toast.innerHTML = `
    <i class="fa-solid ${iconClass}" style="font-size: 1.2rem;"></i>
    <span>${message}</span>
  `;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}
