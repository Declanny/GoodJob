// Form validation and submission handling
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    
    // Form submission handler
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Add loading state
        form.classList.add('loading');
        
        // Simulate form submission delay
        setTimeout(() => {
            // Remove loading state
            form.classList.remove('loading');
            
            // Hide form and show success message
            form.style.display = 'none';
            successMessage.style.display = 'block';
            
            // Reset form after 3 seconds and show it again
            setTimeout(() => {
                form.reset();
                form.style.display = 'block';
                successMessage.style.display = 'none';
            }, 3000);
        }, 1500);
    });
    
    // Real-time validation
    const inputs = form.querySelectorAll('input, textarea, select');
    
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearValidation);
    });
    
    function validateField(e) {
        const field = e.target;
        const value = field.value.trim();
        
        // Remove existing validation
        clearValidation(e);
        
        // Check if required field is empty
        if (field.hasAttribute('required') && !value) {
            showError(field, 'This field is required');
            return;
        }
        
        // Email validation
        if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                showError(field, 'Please enter a valid email address');
                return;
            }
        }
        
        // Phone validation (basic)
        if (field.type === 'tel' && value) {
            const phoneRegex = /^[\d\s\-\+\(\)]+$/;
            if (!phoneRegex.test(value)) {
                showError(field, 'Please enter a valid phone number');
                return;
            }
        }
        
        // Show success state
        showSuccess(field);
    }
    
    function showError(field, message) {
        field.style.borderColor = '#e74c3c';
        field.style.backgroundColor = '#fdf2f2';
        
        // Create error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.cssText = 'color: #e74c3c; font-size: 0.85em; margin-top: 5px;';
        errorDiv.textContent = message;
        
        field.parentNode.appendChild(errorDiv);
    }
    
    function showSuccess(field) {
        field.style.borderColor = '#27ae60';
        field.style.backgroundColor = '#f8fff8';
    }
    
    function clearValidation(e) {
        const field = e.target;
        field.style.borderColor = '#e1e1e1';
        field.style.backgroundColor = '#fafafa';
        
        // Remove error message
        const errorMessage = field.parentNode.querySelector('.error-message');
        if (errorMessage) {
            errorMessage.remove();
        }
    }
    
    // Auto-resize textarea
    const textarea = document.getElementById('message');
    textarea.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = this.scrollHeight + 'px';
    });
    
    // Character counter for message field
    const messageField = document.getElementById('message');
    const maxLength = 500;
    
    // Create character counter
    const counter = document.createElement('div');
    counter.style.cssText = 'text-align: right; font-size: 0.85em; color: #666; margin-top: 5px;';
    counter.textContent = `0 / ${maxLength} characters`;
    messageField.parentNode.appendChild(counter);
    
    messageField.addEventListener('input', function() {
        const length = this.value.length;
        counter.textContent = `${length} / ${maxLength} characters`;
        
        if (length > maxLength) {
            counter.style.color = '#e74c3c';
            this.style.borderColor = '#e74c3c';
        } else if (length > maxLength * 0.8) {
            counter.style.color = '#f39c12';
            this.style.borderColor = '#f39c12';
        } else {
            counter.style.color = '#666';
            this.style.borderColor = '#e1e1e1';
        }
    });
});
