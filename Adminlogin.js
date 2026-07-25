/**
 * Member 5: Admin Login Validation (Heavy Client-Side Logic - 20 pts)
 * File: js/admin-login.js
 */
document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('adminLoginForm');
  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');
  
  if (!loginForm) return;

  // Real-time input validation on blur / input
  usernameInput.addEventListener('input', () => validateUsername());
  passwordInput.addEventListener('input', () => validatePassword());

  // Form submission handler
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const isUserValid = validateUsername();
    const isPassValid = validatePassword();
    
    // Check if all strict client-side validation checks pass
    if (isUserValid && isPassValid) {
      // Simulate authenticating admin credential check
      const username = usernameInput.value.trim();
      const password = passwordInput.value.trim();
      
      // Demo check (e.g. admin / admin123 or any valid format for demonstration)
      if ((username === 'admin' && password === 'admin123') || (username.length >= 4 && password.length >= 6)) {
        
        // Note: Make sure showToast() is defined elsewhere in your project!
        if(typeof showToast === 'function') {
          showToast('Login successful! Redirecting to Admin Portal...', 'success');
        } else {
          alert('Login successful! Redirecting to Admin Portal...');
        }

        // Set admin session state
        sessionStorage.setItem('autowash_admin_session', JSON.stringify({
          username: username,
          role: 'Super Administrator',
          loginTime: new Date().toISOString()
        }));

        // Redirect after brief delay for smooth UX
        setTimeout(() => {
          window.location.href = 'manage-services.html';
        }, 1500); // Added closing braces and 1.5s delay
        
      } else {
        if(typeof showToast === 'function') {
          showToast('Invalid credentials. Please try again.', 'error');
        } else {
          alert('Invalid credentials. Please try again.');
        }
      }
    }
  }); // Added missing closure for the submit event listener

  // Strict Username Validation (Reconstructed)
  function validateUsername() {
    const val = usernameInput.value.trim();
    const errorEl = document.getElementById('usernameError');
    let isValid = true;
    let errorMsg = '';
    
    if (val === '') {
      errorMsg = 'Username is required and cannot be empty.';
      isValid = false;
    } else if (val.length < 4) {
      errorMsg = 'Username must be at least 4 characters long.';
      isValid = false;
    }
    
    setValidationState(usernameInput, errorEl, isValid, errorMsg);
    return isValid;
  }

  // Strict Password Validation
  function validatePassword() {
    const val = passwordInput.value.trim();
    const errorEl = document.getElementById('passwordError');
    let isValid = true;
    let errorMsg = '';
    
    if (val === '') {
      errorMsg = 'Password is required and cannot be empty.';
      isValid = false;
    } else if (val.length < 6) {
      errorMsg = 'Password must be at least 6 characters long.';
      isValid = false;
    } else if (!/(?=.*[a-zA-Z])(?=.*[0-9])/.test(val)) {
      errorMsg = 'Password must contain both letters and numbers.';
      isValid = false;
    }
    
    setValidationState(passwordInput, errorEl, isValid, errorMsg);
    return isValid;
  }

  // Helper function to render error messages and field states
  function setValidationState(inputEl, errorEl, isValid, message) {
    if (isValid) {
      inputEl.classList.remove('is-invalid');
      inputEl.classList.add('is-valid');
      if (errorEl) {
        errorEl.classList.remove('show');
        errorEl.textContent = '';
      }
    } else {
      inputEl.classList.remove('is-valid');
      inputEl.classList.add('is-invalid');
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.classList.add('show');
      }
    }
  }
});