/**
 * js/horoscope.js
 * Module 1: Zodiac Lookup
 */
import { showBtnLoading, hideBtnLoading, renderWithAnimation, showToast } from './helpers.js';

const SKELETON_HTML = `
  <div style="padding: 20px 0;">
    <div class="skeleton" style="width: 64px; height: 64px; margin: 0 auto 16px; border-radius: 50%;"></div>
    <div class="skeleton" style="width: 120px; height: 24px; margin: 0 auto 12px; border-radius: 4px;"></div>
    <div class="skeleton" style="width: 150px; height: 16px; margin: 0 auto 24px; border-radius: 4px;"></div>
    <div class="skeleton" style="width: 100%; height: 60px; margin: 0 auto 24px; border-radius: 8px;"></div>
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; width: 100%;">
      <div class="skeleton" style="height: 60px; border-radius: 8px;"></div>
      <div class="skeleton" style="height: 60px; border-radius: 8px;"></div>
      <div class="skeleton" style="grid-column: 1/-1; height: 60px; border-radius: 8px;"></div>
    </div>
  </div>
`;

const zodiacData = [
  { sign: 'Ma Kết', symbol: '♑', range: '22/12 - 19/01', color: 'Nâu, Đen', number: '4, 8, 13', match: 'Kim Ngưu, Xử Nữ', desc: 'Kiên cường, thực tế và có tham vọng lớn. Bạn luôn nỗ lực để đạt được mục tiêu.' },
  { sign: 'Bảo Bình', symbol: '♒', range: '20/01 - 18/02', color: 'Xanh nhạt, Bạc', number: '4, 7, 11', match: 'Song Tử, Thiên Bình', desc: 'Sáng tạo, độc lập và có tầm nhìn xa trông rộng. Bạn luôn mang đến sự mới mẻ.' },
  { sign: 'Song Ngư', symbol: '♓', range: '19/02 - 20/03', color: 'Tím, Xanh biển', number: '3, 9, 12', match: 'Cự Giải, Bọ Cạp', desc: 'Mơ mộng, nhạy cảm và giàu lòng trắc ẩn. Bạn là người có tâm hồn nghệ sĩ.' },
  { sign: 'Bạch Dương', symbol: '♈', range: '21/03 - 19/04', color: 'Đỏ, Cam', number: '1, 8, 17', match: 'Sư Tử, Nhân Mã', desc: 'Tiên phong, dũng cảm và đầy nhiệt huyết. Bạn luôn sẵn sàng đối mặt với thử thách.' },
  { sign: 'Kim Ngưu', symbol: '♉', range: '20/04 - 20/05', color: 'Xanh lục, Hồng', number: '2, 6, 9', match: 'Ma Kết, Xử Nữ', desc: 'Đáng tin cậy, kiên nhẫn và yêu cái đẹp. Bạn luôn tìm kiếm sự ổn định trong cuộc sống.' },
  { sign: 'Song Tử', symbol: '♊', range: '21/05 - 21/06', color: 'Vàng, Xanh lá', number: '5, 7, 14', match: 'Thiên Bình, Bảo Bình', desc: 'Hoạt ngôn, thông minh và linh hoạt. Bạn là người giao tiếp tuyệt vời.' },
  { sign: 'Cự Giải', symbol: '♋', range: '22/06 - 22/07', color: 'Bạc, Trắng', number: '2, 3, 15', match: 'Bọ Cạp, Song Ngư', desc: 'Ấm áp, chăm sóc và nhạy cảm. Bạn coi trọng gia đình và những người thân yêu.' },
  { sign: 'Sư Tử', symbol: '♌', range: '23/07 - 22/08', color: 'Vàng, Cam', number: '1, 3, 10', match: 'Bạch Dương, Nhân Mã', desc: 'Hào phóng, tự tin và tỏa sáng. Bạn sinh ra để làm người lãnh đạo.' },
  { sign: 'Xử Nữ', symbol: '♍', range: '23/08 - 22/09', color: 'Xanh dương, Be', number: '5, 14, 15', match: 'Kim Ngưu, Ma Kết', desc: 'Tỉ mỉ, thực tế và chu toàn. Bạn luôn cố gắng vươn tới sự hoàn hảo.' },
  { sign: 'Thiên Bình', symbol: '♎', range: '23/09 - 23/10', color: 'Hồng, Xanh lá', number: '4, 6, 13', match: 'Song Tử, Bảo Bình', desc: 'Duyên dáng, công bằng và yêu hòa bình. Bạn là chuyên gia ngoại giao.' },
  { sign: 'Bọ Cạp', symbol: '♏', range: '24/10 - 22/11', color: 'Đỏ đậm, Đen', number: '8, 11, 18', match: 'Cự Giải, Song Ngư', desc: 'Sâu sắc, quyết đoán và bí ẩn. Bạn có một sức hút mãnh liệt.' },
  { sign: 'Nhân Mã', symbol: '♐', range: '23/11 - 21/12', color: 'Tím, Xanh dương', number: '3, 7, 9', match: 'Bạch Dương, Sư Tử', desc: 'Lạc quan, phiêu lưu và thẳng thắn. Bạn khao khát tự do khám phá thế giới.' }
];

const getZodiacSign = (day, month) => {
  if ((month === 1 && day <= 19) || (month === 12 && day >= 22)) return zodiacData[0];
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return zodiacData[1];
  if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) return zodiacData[2];
  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return zodiacData[3];
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return zodiacData[4];
  if ((month === 5 && day >= 21) || (month === 6 && day <= 21)) return zodiacData[5];
  if ((month === 6 && day >= 22) || (month === 7 && day <= 22)) return zodiacData[6];
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return zodiacData[7];
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return zodiacData[8];
  if ((month === 9 && day >= 23) || (month === 10 && day <= 23)) return zodiacData[9];
  if ((month === 10 && day >= 24) || (month === 11 && day <= 22)) return zodiacData[10];
  if ((month === 11 && day >= 23) || (month === 12 && day <= 21)) return zodiacData[11];
  return null;
};

const isValidDate = (d, m, y) => {
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
};

export const initHoroscope = () => {
  const btn = document.getElementById('zodiac-btn');
  const resultDiv = document.getElementById('zodiac-result');
  const dayInput = document.getElementById('zodiac-day');
  const monthInput = document.getElementById('zodiac-month');
  const yearInput = document.getElementById('zodiac-year');

  if (!btn || !resultDiv) return;

  btn.addEventListener('click', async () => {
    const day = parseInt(dayInput.value, 10);
    const month = parseInt(monthInput.value, 10);
    const year = parseInt(yearInput.value, 10);

    if (!day || !month || !year || !isValidDate(day, month, year)) {
      showToast('warning', 'Lỗi nhập liệu', 'Vui lòng kiểm tra lại ngày, tháng, năm sinh.');
      renderWithAnimation(resultDiv, `
        <div style="grid-column: 1/-1; text-align: center; color: var(--error); padding: 32px; background: var(--white); border-radius: var(--radius-md); border: 1px solid var(--border);">
          <i data-lucide="calendar-x" width="40" style="opacity:0.8; margin-bottom:12px"></i>
          <h4 style="margin-bottom:8px">Ngày không hợp lệ</h4>
          <p style="color:var(--text-sub); font-size:0.9rem;">Vui lòng kiểm tra lại thông tin bạn đã nhập.</p>
        </div>
      `);
      return;
    }

    showBtnLoading(btn, 'Đang phân tích...');
    renderWithAnimation(resultDiv, SKELETON_HTML);

    // Simulate API delay for better UX
    await new Promise(resolve => setTimeout(resolve, 800));

    const signData = getZodiacSign(day, month);

    if (signData) {
      renderWithAnimation(resultDiv, `
        <div class="result-symbol">${signData.symbol}</div>
        <h3 class="text-gradient" style="font-size: 1.5rem; margin-bottom: 4px">${signData.sign}</h3>
        <div style="font-size:0.85rem; font-weight:600; color:var(--text-sub); margin-bottom:16px">${signData.range}</div>
        <p style="font-size:0.9rem; margin-bottom: 20px">${signData.desc}</p>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; width: 100%; text-align: left; font-size: 0.85rem;">
          <div style="background: var(--white); padding: 12px; border-radius: var(--radius-sm); border: 1px solid var(--border);">
            <div style="color:var(--text-muted); font-size:0.75rem; margin-bottom:4px">Màu may mắn</div>
            <div style="font-weight:600">${signData.color}</div>
          </div>
          <div style="background: var(--white); padding: 12px; border-radius: var(--radius-sm); border: 1px solid var(--border);">
            <div style="color:var(--text-muted); font-size:0.75rem; margin-bottom:4px">Số may mắn</div>
            <div style="font-weight:600">${signData.number}</div>
          </div>
          <div style="grid-column: 1 / -1; background: var(--white); padding: 12px; border-radius: var(--radius-sm); border: 1px solid var(--border);">
            <div style="color:var(--text-muted); font-size:0.75rem; margin-bottom:4px">Cung hợp nhau</div>
            <div style="font-weight:600">${signData.match}</div>
          </div>
        </div>
      `);
      showToast('success', 'Thành công', `Bạn thuộc cung ${signData.sign}.`);
    }

    hideBtnLoading(btn);
  });
};
