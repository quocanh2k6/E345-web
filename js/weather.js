/**
 * js/weather.js
 * Module 4: Weather API
 */
import { showBtnLoading, hideBtnLoading, renderWithAnimation, showToast } from './helpers.js';

const SKELETON_HTML = `
  <div class="w-main" style="padding: 20px 0;">
    <div class="skeleton" style="width: 120px; height: 14px; margin: 0 auto 16px; border-radius: 4px;"></div>
    <div class="skeleton" style="width: 72px; height: 72px; margin: 0 auto 16px; border-radius: 50%;"></div>
    <div class="skeleton" style="width: 90px; height: 48px; margin: 0 auto 12px; border-radius: 8px;"></div>
    <div class="skeleton" style="width: 140px; height: 18px; margin: 0 auto; border-radius: 4px;"></div>
  </div>
  <div class="w-stats">
    ${'<div class="w-stat-item"><div class="skeleton" style="width:36px;height:36px;border-radius:12px;flex-shrink:0"></div><div style="flex:1"><div class="skeleton" style="width:60%;height:12px;margin-bottom:6px;border-radius:2px"></div><div class="skeleton" style="width:80%;height:16px;border-radius:2px"></div></div></div>'.repeat(3)}
  </div>
`;

const getWeatherCodeInfo = (code) => {
  const codes = {
    0: { desc: 'Trời quang đãng', icon: '☀️' },
    1: { desc: 'Ít mây', icon: '🌤️' },
    2: { desc: 'Nhiều mây', icon: '⛅' },
    3: { desc: 'Âm u', icon: '☁️' },
    45: { desc: 'Sương mù', icon: '🌫️' },
    48: { desc: 'Sương mù lạnh', icon: '🌫️' },
    51: { desc: 'Mưa phùn nhẹ', icon: '🌧️' },
    53: { desc: 'Mưa phùn vừa', icon: '🌧️' },
    55: { desc: 'Mưa phùn dày', icon: '🌧️' },
    61: { desc: 'Mưa nhẹ', icon: '🌦️' },
    63: { desc: 'Mưa vừa', icon: '🌧️' },
    65: { desc: 'Mưa to', icon: '🌧️' },
    71: { desc: 'Tuyết nhẹ', icon: '🌨️' },
    80: { desc: 'Mưa rào nhẹ', icon: '🌦️' },
    81: { desc: 'Mưa rào', icon: '🌧️' },
    82: { desc: 'Mưa rào to', icon: '⛈️' },
    95: { desc: 'Giông bão', icon: '⛈️' }
  };
  return codes[code] || { desc: 'Không rõ', icon: '❓' };
};

export const initWeather = () => {
  const btn = document.getElementById('weather-btn');
  const cityInput = document.getElementById('weather-city');
  const resultContainer = document.getElementById('weather-result');

  if (!btn || !cityInput || !resultContainer) return;

    btn.addEventListener('click', async () => {
    const city = cityInput.value.trim();
    if (!city) {
      showToast('warning', 'Thiếu thông tin', 'Vui lòng nhập tên thành phố cần tra cứu.');
      renderWithAnimation(resultContainer, `
        <div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 20px;">
          <i data-lucide="map-pin" width="32" style="margin-bottom:12px; opacity:0.5"></i>
          <p>Nhập tên thành phố để bắt đầu.</p>
        </div>
      `);
      return;
    }

    showBtnLoading(btn, 'Tra cứu...');
    renderWithAnimation(resultContainer, SKELETON_HTML);

    try {
      // 1. Get Coordinates
      const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=vi`);
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        throw new Error('Không tìm thấy thành phố.');
      }

      const { latitude, longitude, name, country } = geoData.results[0];

      // 2. Get Weather
      const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,visibility`);
      const weatherData = await weatherRes.json();
      
      if (weatherData.error) throw new Error('Lỗi dữ liệu thời tiết.');

      const current = weatherData.current;
      const info = getWeatherCodeInfo(current.weather_code);

      // Render
      const html = `
        <div class="w-main">
          <div style="font-size: 0.9rem; font-weight: 600; color: var(--text-sub); margin-bottom: 8px;">
            <i data-lucide="map-pin" width="14" style="display:inline;vertical-align:middle;margin-right:4px"></i>
            ${name}, ${country}
          </div>
          <div class="w-icon">${info.icon}</div>
          <div class="w-temp text-gradient">${Math.round(current.temperature_2m)}°C</div>
          <div class="w-desc">${info.desc}</div>
        </div>
        <div class="w-stats">
          <div class="w-stat-item">
            <div class="w-stat-icon hum"><i data-lucide="droplets" width="18"></i></div>
            <div>
              <div class="w-stat-label">Độ ẩm</div>
              <div class="w-stat-value">${current.relative_humidity_2m}%</div>
            </div>
          </div>
          <div class="w-stat-item">
            <div class="w-stat-icon wnd"><i data-lucide="wind" width="18"></i></div>
            <div>
              <div class="w-stat-label">Tốc độ gió</div>
              <div class="w-stat-value">${current.wind_speed_10m} km/h</div>
            </div>
          </div>
          <div class="w-stat-item">
            <div class="w-stat-icon vis"><i data-lucide="eye" width="18"></i></div>
            <div>
              <div class="w-stat-label">Tầm nhìn</div>
              <div class="w-stat-value">${(current.visibility / 1000).toFixed(1)} km</div>
            </div>
          </div>
        </div>
      `;

      renderWithAnimation(resultContainer, html);

    } catch (error) {
      const isNotFound = error.message === 'Không tìm thấy thành phố.';
      renderWithAnimation(resultContainer, `
        <div style="grid-column: 1/-1; text-align: center; padding: 32px; background: var(--white); border-radius: var(--radius-md); border: 1px solid var(--border);">
          <i data-lucide="${isNotFound ? 'map-pin-off' : 'cloud-off'}" width="40" style="color:var(--error); opacity:0.8; margin-bottom:12px"></i>
          <h4 style="margin-bottom:8px">${isNotFound ? 'Không tìm thấy' : 'Lỗi kết nối'}</h4>
          <p style="color:var(--text-sub); font-size:0.9rem; margin-bottom:16px">${isNotFound ? `Không tìm thấy dữ liệu cho "${city}".` : 'Không thể lấy dữ liệu thời tiết.'}</p>
          <button class="btn" style="background:var(--bg); border:1px solid var(--border); color:var(--text);" onclick="document.getElementById('weather-btn').click()">
            <i data-lucide="refresh-cw" width="16"></i> Thử lại
          </button>
        </div>
      `);
      showToast('error', 'Lỗi tra cứu', error.message);
    } finally {
      hideBtnLoading(btn);
    }
  });

  // Allow Enter key submission
  cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') btn.click();
  });
};
