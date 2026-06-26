/**
 * js/users.js
 * Module 2: Random Users List
 */
import { showBtnLoading, hideBtnLoading, renderWithAnimation, debounce, showToast } from './helpers.js';

let usersData = [];

const SKELETON_HTML = `
  <div class="user-card">
    <div class="skeleton" style="width:44px;height:44px;border-radius:50%;flex-shrink:0"></div>
    <div class="user-info" style="flex:1">
      <div class="skeleton" style="height:14px;width:70%;margin-bottom:8px"></div>
      <div class="skeleton" style="height:11px;width:50%"></div>
    </div>
  </div>
`.repeat(8);

const renderUsers = (users, container) => {
  if (users.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">
        <i data-lucide="users-x" width="48" style="opacity:0.5; margin-bottom:12px"></i>
        <p>Không tìm thấy người dùng nào phù hợp.</p>
      </div>
    `;
    if (window.lucide) lucide.createIcons({ root: container });
    return;
  }

  const html = users.map(user => `
    <div class="user-card">
      <img src="${user.picture.medium}" alt="Avatar" class="user-avatar" loading="lazy">
      <div class="user-info">
        <h4>${user.name.first} ${user.name.last}</h4>
        <p><i data-lucide="mail" width="12" style="display:inline;vertical-align:middle;margin-right:4px"></i>${user.email}</p>
        <p style="margin-top:4px"><i data-lucide="map-pin" width="12" style="display:inline;vertical-align:middle;margin-right:4px"></i>${user.location.country}</p>
      </div>
    </div>
  `).join('');

  renderWithAnimation(container, html);
};

const fetchUsers = async (container, reloadBtn) => {
  container.innerHTML = SKELETON_HTML;
  if (reloadBtn) showBtnLoading(reloadBtn, 'Đang tải...');

  try {
    const res = await fetch('https://randomuser.me/api/?results=12');
    if (!res.ok) throw new Error('API Error');
    const data = await res.json();
    usersData = data.results;
    renderUsers(usersData, container);
    showToast('success', 'Tải thành công', 'Đã lấy danh sách người dùng mới.');
  } catch (error) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 40px; background: var(--white); border-radius: var(--radius-md); border: 1px solid var(--border);">
        <i data-lucide="cloud-off" width="48" style="color:var(--error); opacity:0.8; margin-bottom:16px"></i>
        <h4 style="margin-bottom:8px">Không thể kết nối</h4>
        <p style="color:var(--text-sub); font-size:0.9rem; margin-bottom:20px">API không phản hồi. Vui lòng thử lại sau.</p>
        <button class="btn" style="background:var(--bg); border:1px solid var(--border); color:var(--text);" onclick="document.getElementById('user-reload').click()">
          <i data-lucide="refresh-cw" width="16"></i> Thử lại
        </button>
      </div>
    `;
    if (window.lucide) lucide.createIcons({ root: container });
    showToast('error', 'Lỗi hệ thống', 'Không thể tải danh sách người dùng.');
  } finally {
    if (reloadBtn) hideBtnLoading(reloadBtn);
  }
};

export const initUsers = () => {
  const container = document.getElementById('users-grid');
  const reloadBtn = document.getElementById('user-reload');
  const searchInput = document.getElementById('user-search');

  if (!container) return;

  // Initial fetch
  fetchUsers(container, reloadBtn);

  // Reload event
  if (reloadBtn) {
    reloadBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      fetchUsers(container, reloadBtn);
    });
  }

  // Search filter with Debounce
  if (searchInput) {
    searchInput.addEventListener('input', debounce((e) => {
      const term = e.target.value.toLowerCase();
      const filtered = usersData.filter(user => 
        `${user.name.first} ${user.name.last}`.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term)
      );
      renderUsers(filtered, container);
    }, 300));
  }
};
