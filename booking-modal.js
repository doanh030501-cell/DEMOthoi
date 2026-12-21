(function () {
  const style = document.createElement('style');
  style.innerHTML = `
    .tk-modal-backdrop {
      position: fixed; inset: 0; z-index: 9999;
      background: rgba(15, 23, 18, 0.65);
      backdrop-filter: blur(8px);
      display: none; align-items: center; justify-content: center;
      padding: 16px;
    }
    .tk-modal-backdrop.show { display: flex; }
    .tk-modal-box {
      background: #ffffff; color: #18181b;
      width: 100%; max-width: 480px;
      border-radius: 20px; padding: 28px;
      box-shadow: 0 24px 60px rgba(0,0,0,0.25);
      position: relative;
      font-family: 'Montserrat', 'Plus Jakarta Sans', sans-serif;
      animation: tkPop 0.22s ease;
    }
    @keyframes tkPop {
      from { opacity: 0; transform: translateY(14px) scale(0.97); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .tk-modal-close {
      position: absolute; top: 16px; right: 16px;
      width: 34px; height: 34px; border-radius: 50%;
      border: 1px solid #e4e4e7; background: #fafaf8;
      font-size: 18px; cursor: pointer; display: grid; place-items: center;
    }
    .tk-modal-close:hover { background: #14532d; color: #fff; }
    .tk-modal-eyebrow {
      font-size: 11px; font-weight: 700; color: #15803d;
      letter-spacing: 0.8px; text-transform: uppercase;
    }
    .tk-modal-box h3 { font-size: 22px; font-weight: 800; margin: 4px 0 6px; }
    .tk-modal-sub { font-size: 13px; color: #52525b; margin-bottom: 18px; }
    .tk-form-group { margin-bottom: 12px; text-align: left; }
    .tk-form-group label { display: block; font-size: 12px; font-weight: 600; margin-bottom: 5px; }
    .tk-form-group input, .tk-form-group select {
      width: 100%; padding: 10px 12px; border-radius: 10px;
      border: 1px solid #d4d4d8; font-family: inherit; font-size: 13.5px;
    }
    .tk-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .tk-submit-btn {
      width: 100%; margin-top: 8px; padding: 13px;
      border-radius: 12px; font-family: inherit; font-size: 14px; font-weight: 700;
      cursor: pointer;
      background: rgba(20, 83, 45, 0.12);
      backdrop-filter: blur(10px);
      border: 1.5px solid rgba(20, 83, 45, 0.5);
      color: #14532d; transition: 0.2s;
    }
    .tk-submit-btn:hover { background: #14532d; color: #fff; }
  `;
  document.head.appendChild(style);

  const modalHTML = `
    <div class="tk-modal-backdrop" id="tkBookingModal">
      <div class="tk-modal-box">
        <button type="button" class="tk-modal-close" id="tkCloseModal">✕</button>
        <span class="tk-modal-eyebrow">TREKAHOLIC BOOKING</span>
        <h3>Đặt giữ chỗ hành trình</h3>
        <p class="tk-modal-sub">Điền thông tin bên dưới, tư vấn viên sẽ liên hệ xác nhận lịch trình & giữ chỗ trong 15 phút.</p>
        <form id="tkQuickBookForm">
          <div class="tk-form-group">
            <label>Chọn cung đường / Tour</label>
            <select id="tkTourSelect">
              <optgroup label="Trekking">
                <option value="Fansipan 3N2Đ (Cung Sín Chải)">Fansipan 3N2Đ (Cung Sín Chải)</option>
                <option value="Ky Quan San">Ky Quan San</option>
                <option value="Lảo Thẩn">Lảo Thẩn</option>
                <option value="Lùng Cúng">Lùng Cúng</option>
                <option value="Ngũ Chỉ Sơn">Ngũ Chỉ Sơn</option>
                <option value="Nhìu Cồ San">Nhìu Cồ San</option>
                <option value="Phu Sa Phìn (Tà Xùa)">Phu Sa Phìn (Tà Xùa)</option>
                <option value="Tà Chì Nhù">Tà Chì Nhù</option>
                <option value="LangBiang">LangBiang</option>
              </optgroup>
              <optgroup label="Mountain Hiking">
                <option value="Tà Năng Phan Dũng">Tà Năng Phan Dũng</option>
                <option value="Bidoup – Tà Giang">Bidoup – Tà Giang</option>
                <option value="Thác K50">Thác K50</option>
                <option value="Hiking Đá Bia Phú Yên">Hiking Đá Bia Phú Yên</option>
                <option value="Ngũ Long Công Chúa">Ngũ Long Công Chúa</option>
              </optgroup>
              <optgroup label="Nature Walking">
                <option value="Tà Đùng – Chư Bluk">Tà Đùng – Chư Bluk</option>
                <option value="Bù Gia Mập">Bù Gia Mập</option>
                <option value="8 Nàng Tiên">8 Nàng Tiên</option>
                <option value="Walking Hòn Bà">Walking Hòn Bà</option>
              </optgroup>
            </select>
          </div>
          <div class="tk-row-2">
            <div class="tk-form-group">
              <label>Họ và tên</label>
              <input type="text" placeholder="Nguyễn Văn A" required />
            </div>
            <div class="tk-form-group">
              <label>Số điện thoại / Zalo</label>
              <input type="tel" placeholder="0912 345 678" required />
            </div>
          </div>
          <div class="tk-row-2">
            <div class="tk-form-group">
              <label>Ngày khởi hành dự kiến</label>
              <input type="date" required />
            </div>
            <div class="tk-form-group">
              <label>Số lượng khách</label>
              <input type="number" min="1" max="12" value="2" required />
            </div>
          </div>
          <button type="submit" class="tk-submit-btn">Xác nhận đặt giữ chỗ</button>
        </form>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', modalHTML);

  const modal = document.getElementById('tkBookingModal');
  window.openBookingModal = function (tourName) {
    if (tourName) {
      const sel = document.getElementById('tkTourSelect');
      for (let opt of sel.options) {
        if (opt.value.includes(tourName)) { sel.value = opt.value; break; }
      }
    }
    modal.classList.add('show');
  };

  document.getElementById('tkCloseModal').onclick = () => modal.classList.remove('show');
  modal.onclick = (e) => { if (e.target === modal) modal.classList.remove('show'); };
  document.getElementById('tkQuickBookForm').onsubmit = function (e) {
    e.preventDefault();
    alert('Đã gửi yêu cầu giữ chỗ thành công! Đội ngũ Trekaholic sẽ liên hệ bạn ngay.');
    modal.classList.remove('show');
    this.reset();
  };
})();
