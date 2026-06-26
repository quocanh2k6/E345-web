/**
 * js/residence.js
 * Module 3: Residence Registration Form
 */
import { showValidationMsg, clearValidationMsg, validateRequired, validateEmail, validatePhone, validateCccd, showToast, showBtnLoading, hideBtnLoading } from './helpers.js';

const API_BASE = 'https://provinces.open-api.vn/api';

const apiCache = {};

const fetchOptions = async (url) => {
  if (apiCache[url]) return apiCache[url];
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    apiCache[url] = data;
    return data;
  } catch (error) {
    console.error('API Error:', error);
    return null;
  }
};

const populateSelect = (selectElement, data, placeholder) => {
  selectElement.innerHTML = `<option value="">${placeholder}</option>`;
  if (!data) return;
  
  const fragment = document.createDocumentFragment();
  data.forEach(item => {
    const option = document.createElement('option');
    option.value = item.code;
    option.textContent = item.name;
    fragment.appendChild(option);
  });
  selectElement.appendChild(fragment);
  selectElement.disabled = false;
};

export const initResidence = () => {
  const form = document.getElementById('residence-form');
  const provSelect = document.getElementById('res-province');
  const distSelect = document.getElementById('res-district');
  const wardSelect = document.getElementById('res-ward');
  
  if (!form || !provSelect || !distSelect || !wardSelect) return;

  // Load Provinces initially
  const loadProvinces = async () => {
    provSelect.innerHTML = `<option value="">Đang tải dữ liệu...</option>`;
    const provinces = await fetchOptions(`${API_BASE}/p/`);
    populateSelect(provSelect, provinces, 'Chọn Tỉnh / Thành phố');
  };
  loadProvinces();

  // Handle Province change
  provSelect.addEventListener('change', async (e) => {
    const code = e.target.value;
    distSelect.innerHTML = `<option value="">Chọn Quận / Huyện</option>`;
    wardSelect.innerHTML = `<option value="">Chọn Phường / Xã</option>`;
    distSelect.disabled = true;
    wardSelect.disabled = true;

    if (code) {
      distSelect.innerHTML = `<option value="">Đang tải dữ liệu...</option>`;
      const data = await fetchOptions(`${API_BASE}/p/${code}?depth=2`);
      if (data && data.districts) populateSelect(distSelect, data.districts, 'Chọn Quận / Huyện');
    }
  });

  // Handle District change
  distSelect.addEventListener('change', async (e) => {
    const code = e.target.value;
    wardSelect.innerHTML = `<option value="">Chọn Phường / Xã</option>`;
    wardSelect.disabled = true;

    if (code) {
      wardSelect.innerHTML = `<option value="">Đang tải dữ liệu...</option>`;
      const data = await fetchOptions(`${API_BASE}/d/${code}?depth=2`);
      if (data && data.wards) populateSelect(wardSelect, data.wards, 'Chọn Phường / Xã');
    }
  });

  // Form Validation and Submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    // Fields to validate
    const fields = [
      { id: 'res-name', check: validateRequired, msg: 'Vui lòng nhập họ và tên' },
      { id: 'res-cccd', check: validateCccd, msg: 'CCCD/Hộ chiếu không hợp lệ (9-12 số)' },
      { id: 'res-dob', check: validateRequired, msg: 'Vui lòng chọn ngày sinh' },
      { id: 'res-gender', check: validateRequired, msg: 'Vui lòng chọn giới tính' },
      { id: 'res-phone', check: validatePhone, msg: 'Số điện thoại không hợp lệ' },
      { id: 'res-email', check: validateEmail, msg: 'Email không hợp lệ' },
      { id: 'res-reason', check: validateRequired, msg: 'Vui lòng nhập lý do đăng ký' },
    ];

    fields.forEach(field => {
      const el = document.getElementById(field.id);
      if (!field.check(el.value)) {
        showValidationMsg(`msg-${field.id.replace('res-', '')}`, field.msg);
        isValid = false;
      } else {
        clearValidationMsg(`msg-${field.id.replace('res-', '')}`);
      }
    });

    // Custom address validation
    const address = document.getElementById('res-address').value;
    const isAddressValid = provSelect.value && distSelect.value && wardSelect.value && address.trim().length > 0;
    
    if (!isAddressValid) {
      showValidationMsg('msg-address', 'Vui lòng chọn đầy đủ địa chỉ và số nhà');
      isValid = false;
    } else {
      clearValidationMsg('msg-address');
    }

    if (isValid) {
      const submitBtn = form.querySelector('button[type="submit"]');
      showBtnLoading(submitBtn, 'Đang xử lý...');
      
      setTimeout(() => {
        form.reset();
        distSelect.disabled = true;
        wardSelect.disabled = true;
        hideBtnLoading(submitBtn);
        showToast('success', 'Đăng ký thành công', 'Thông tin cư trú của bạn đã được ghi nhận.');
      }, 1500);
    } else {
      showToast('error', 'Lỗi nhập liệu', 'Vui lòng kiểm tra lại các trường màu đỏ.');
    }
  });

  // Clear validation on input
  form.addEventListener('input', (e) => {
    if (e.target.id) {
      clearValidationMsg(`msg-${e.target.id.replace('res-', '')}`);
    }
  });
};
