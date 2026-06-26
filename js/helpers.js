/**
 * js/helpers.js
 * Utility functions for validation and UI updates
 */

// Inject loading animation styles
const style = document.createElement('style');
style.textContent = `
  @keyframes spin { 100% { transform: rotate(360deg); } } 
  .spin { animation: spin 1s linear infinite; }
  .fade-in { animation: fadeIn 0.4s ease-in-out forwards; opacity: 0; }
  @keyframes fadeIn { to { opacity: 1; } }
`;
document.head.appendChild(style);

// Show loading state on a button
export const showBtnLoading = (btnElement, loadingText = 'Đang xử lý...') => {
  if (!btnElement) return;
  btnElement.disabled = true;
  btnElement.dataset.originalHtml = btnElement.innerHTML;
  btnElement.innerHTML = `<i data-lucide="loader-2" width="16" class="spin"></i> ${loadingText}`;
  if (window.lucide) lucide.createIcons();
};

// Revert button loading state
export const hideBtnLoading = (btnElement) => {
  if (!btnElement) return;
  btnElement.disabled = false;
  if (btnElement.dataset.originalHtml) {
    btnElement.innerHTML = btnElement.dataset.originalHtml;
  }
  if (window.lucide) lucide.createIcons();
};

// Validation helpers
export const showValidationMsg = (elementId, message, type = 'error') => {
  const el = document.getElementById(elementId);
  if (!el) return;
  el.innerHTML = `<i data-lucide="${type === 'error' ? 'alert-circle' : 'check-circle'}" width="14"></i> ${message}`;
  el.className = `validation-msg is-${type} fade-in`;
  const inputEl = document.getElementById(elementId.replace('msg-', 'res-')); // Specific to residence form structure
  if (inputEl) {
    inputEl.style.borderColor = type === 'error' ? 'var(--error)' : 'var(--success)';
  }
  if (window.lucide) lucide.createIcons({ root: el });
};

export const clearValidationMsg = (elementId) => {
  const el = document.getElementById(elementId);
  if (!el) return;
  el.innerHTML = '';
  el.className = 'validation-msg';
  const inputEl = document.getElementById(elementId.replace('msg-', 'res-'));
  if (inputEl) {
    inputEl.style.borderColor = ''; // Reset to default
  }
};

export const validateRequired = (value) => value && value.trim().length > 0;
export const validateEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
export const validatePhone = (value) => /^(0[3|5|7|8|9])+([0-9]{8})$/.test(value.replace(/\s/g, ''));
export const validateCccd = (value) => /^[0-9]{9,12}$/.test(value.trim());

// Smooth render helper
export const renderWithAnimation = (container, html) => {
  container.innerHTML = html;
  container.classList.remove('fade-in');
  void container.offsetWidth; // Trigger reflow
  container.classList.add('fade-in');
  if (window.lucide) lucide.createIcons({ root: container });
};

// Toast Notification System
export const showToast = (type = 'info', title, message = '') => {
  const container = document.getElementById('toast-container');
  if (!container) return;
  
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  let iconName = 'info';
  if (type === 'success') iconName = 'check-circle';
  if (type === 'error') iconName = 'x-circle';
  if (type === 'warning') iconName = 'alert-triangle';

  toast.innerHTML = `
    <div class="toast-icon"><i data-lucide="${iconName}" width="20"></i></div>
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      ${message ? `<div>${message}</div>` : ''}
    </div>
  `;
  
  container.appendChild(toast);
  if (window.lucide) lucide.createIcons({ root: toast });

  setTimeout(() => {
    toast.classList.add('hiding');
    toast.addEventListener('animationend', () => toast.remove());
  }, 4000);
};

// Debounce utility for performance
export const debounce = (func, delay) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), delay);
  };
};
