document.addEventListener('DOMContentLoaded', () => {
  const addServiceForm = document.getElementById('addServiceForm');
  const servicesTableBody = document.getElementById('servicesTableBody');
  
  // Input Fields
  const nameInput = document.getElementById('serviceName');
  const categorySelect = document.getElementById('serviceCategory');
  const priceInput = document.getElementById('servicePrice');
  const durationInput = document.getElementById('serviceDuration');
  const descInput = document.getElementById('serviceDescription');
  const featuresInput = document.getElementById('serviceFeatures');
  const popularCheck = document.getElementById('servicePopular');
  
  // Render existing services on page load
  renderServicesTable();
  
  if (!addServiceForm) return;
  
  // Real-time input listeners for validation
  nameInput.addEventListener('input', () => validateServiceName());
  categorySelect.addEventListener('change', () => validateCategory());
  priceInput.addEventListener('input', () => validatePrice());
  durationInput.addEventListener('input', () => validateDuration());
  descInput.addEventListener('input', () => validateDescription());
  featuresInput.addEventListener('input', () => validateFeatures());

  // Form Submit Event Listener (FIXED)
  addServiceForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent page reload

    // Run strict client-side validation on all fields
    const isNameValid = validateServiceName();
    const isCategoryValid = validateCategory();
    const isPriceValid = validatePrice();
    const isDurationValid = validateDuration();
    const isDescValid = validateDescription();
    const isFeaturesValid = validateFeatures();
    
    const isFormValid = isNameValid && isCategoryValid && isPriceValid && isDurationValid && isDescValid && isFeaturesValid;
    
    if (isFormValid) {
      // Parse features into array
      const rawFeatures = featuresInput.value.split(',').map(f => f.trim()).filter(f => f.length > 0);
      const newService = {
        id: 'srv_' + Date.now(),
        name: nameInput.value.trim(),
        category: categorySelect.value,
        price: parseFloat(priceInput.value),
        duration: durationInput.value.trim(),
        description: descInput.value.trim(),
        features: rawFeatures,
        popular: popularCheck ? popularCheck.checked : false,
        active: true
      };
      
      // Save to localStorage
      const services = getServices();
      services.push(newService);
      localStorage.setItem('autowash_services', JSON.stringify(services));
      
      // Reset form and UI
      addServiceForm.reset();
      clearValidationStyles();
      renderServicesTable();
      
      if(typeof showToast === 'function') {
        showToast(`Service "${newService.name}" added successfully!`, 'success');
      } else {
        alert(`Service "${newService.name}" added successfully!`);
      }
    } else {
      if(typeof showToast === 'function') {
        showToast('Validation failed! Please check highlighted red fields.', 'danger');
      } else {
        alert('Validation failed! Please check highlighted red fields.');
      }
    }
  });

  // Strict Validation Rules
  function validateServiceName() {
    const val = nameInput.value.trim();
    const errorEl = document.getElementById('nameError');
    let isValid = true;
    let msg = '';
    if (val === '') {
      msg = 'Service name cannot be empty.';
      isValid = false;
    } else if (val.length < 3) {
      msg = 'Service name must be at least 3 characters long.';
      isValid = false;
    }
    setValidationState(nameInput, errorEl, isValid, msg);
    return isValid;
  }

  function validateCategory() {
    const val = categorySelect.value;
    const errorEl = document.getElementById('categoryError');
    let isValid = true;
    let msg = '';
    if (val === '' || val === 'Select Category') {
      msg = 'Please select a valid wash package category.';
      isValid = false;
    }
    setValidationState(categorySelect, errorEl, isValid, msg);
    return isValid;
  }

  function validatePrice() {
    const val = priceInput.value.trim();
    const errorEl = document.getElementById('priceError');
    let isValid = true;
    let msg = '';
    if (val === '') {
      msg = 'Price is required.';
      isValid = false;
    } else {
      const num = parseFloat(val);
      if (isNaN(num)) {
        msg = 'Price must be a valid numerical amount.';
        isValid = false;
      } else if (num <= 0) {
         msg = 'Price must be a positive number greater than $0.00.';
        isValid = false;
      }
    }
    setValidationState(priceInput, errorEl, isValid, msg);
    return isValid;
  }

  function validateDuration() {
    const val = durationInput.value.trim();
    const errorEl = document.getElementById('durationError');
    let isValid = true;
    let msg = '';
    if (val === '') {
      msg = 'Estimated duration is required (e.g. 30 mins).';
      isValid = false;
    }
    setValidationState(durationInput, errorEl, isValid, msg);
    return isValid;
  }

  // FIXED: Added missing "if (val === '') {" 
  function validateDescription() {
    const val = descInput.value.trim();
    const errorEl = document.getElementById('descError');
    let isValid = true;
    let msg = '';
    
    if (val === '') { 
      msg = 'Description cannot be empty.';
      isValid = false;
    } else if (val.length < 10) {
      msg = 'Description must be at least 10 characters long.';
      isValid = false;
    }
    setValidationState(descInput, errorEl, isValid, msg);
    return isValid;
  }

  function validateFeatures() {
    const val = featuresInput.value.trim();
    const errorEl = document.getElementById('featuresError');
    let isValid = true;
    let msg = '';
    if (val === '') {
      msg = 'Please enter at least one key feature.';
      isValid = false;
    }
    setValidationState(featuresInput, errorEl, isValid, msg);
    return isValid;
  }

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

  function clearValidationStyles() {
    const inputs = addServiceForm.querySelectorAll('.form-control');
    inputs.forEach(input => {
      input.classList.remove('is-invalid', 'is-valid');
    });
    const errors = addServiceForm.querySelectorAll('.error-feedback');
    errors.forEach(err => err.classList.remove('show'));
  }

  // Get services from localStorage
  function getServices() {
    return JSON.parse(localStorage.getItem('autowash_services')) || [];
  }

  // Render Table (FIXED map function structure)
  function renderServicesTable() {
    if (!servicesTableBody) return;
    const services = getServices();
    
    if (services.length === 0) {
      servicesTableBody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align:center; padding: 2rem; color: var(--text-muted);">
            No services configured yet. Add a service using the form.
          </td>
        </tr>
      `;
      return;
    }

    servicesTableBody.innerHTML = services.map(srv => `
      <tr>
        <td>
          <div style="font-weight: 600;">${srv.name}</div>
          <div style="font-size: 0.75rem; color: var(--text-muted);">${srv.duration || 'N/A'}</div>
        </td>
        <td>
          <span class="badge ${srv.category === 'VIP' ? 'badge-primary' : (srv.category === 'Premium' ? 'badge-warning' : 'badge-success')}">
            ${srv.category}
          </span>
        </td>
        <td style="font-weight: 700; color: var(--primary);">$${parseFloat(srv.price).toFixed(2)}</td>
        <td>
          <label class="switch">
            <input type="checkbox" ${srv.active ? 'checked' : ''} onchange="toggleServiceStatus('${srv.id}')">
            <span class="slider"></span>
          </label>
        </td>
        <td>${srv.popular ? '<span class="badge badge-warning">Popular</span>' : '<span style="color: var(--text-dim);">-</span>'}</td>
        <td>
          <div class="action-btns">
            <button class="btn-icon delete" title="Delete Service" onclick="deleteService('${srv.id}')">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  // Global functions for inline onclick handlers
  window.toggleServiceStatus = function(id) {
    let services = getServices();
    services = services.map(s => {
      if (s.id === id) {
        s.active = !s.active;
        if(typeof showToast === 'function') {
          showToast(`Service "${s.name}" is now ${s.active ? 'Active' : 'Inactive'}`, s.active ? 'success' : 'warning');
        }
      }
      return s;
    });
    localStorage.setItem('autowash_services', JSON.stringify(services));
    renderServicesTable();
  };

  window.deleteService = function(id) {
    let services = getServices();
    const target = services.find(s => s.id === id);
    if (confirm(`Are you sure you want to delete "${target ? target.name : 'this service'}"?`)) {
      services = services.filter(s => s.id !== id);
      localStorage.setItem('autowash_services', JSON.stringify(services));
      renderServicesTable();
      if(typeof showToast === 'function') {
        showToast('Service deleted successfully.', 'info');
      }
    }
  };
});