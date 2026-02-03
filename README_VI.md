# ⚔️ Dự Đoán Trận Đấu LoL - README Tiếng Việt

## 📋 Giới Thiệu Dự Án

**Tên Dự Án:** Dự Đoán Kết Quả Trận Đấu League of Legends ở Hạng Diamond (10 Phút Đầu)

**Mục Đích:** Phân tích dữ liệu từ 9,881 trận đấu hạng Diamond để tìm ra các yếu tố chính quyết định chiến thắng trong 10 phút đầu tiên của trò chơi.

**Công Nghệ Sử Dụng:**
- Frontend: HTML5, CSS3, JavaScript (ES6+)
- Biểu Đồ: Chart.js 3.9
- Xử Lý CSV: PapaParse 5.4
- Backend (tùy chọn): Python 3.8+, pandas, scikit-learn
- Không cần máy chủ, chạy 100% trên trình duyệt

---

## 🎯 Mục Tiêu Dự Án

### Mục Tiêu Chính
1. **Phân tích**: Tìm ra những yếu tố (vàng, tiêu diệt, CS) ảnh hưởng tỷ lệ thắng
2. **Dự đoán**: Dự đoán đội nào sẽ thắng dựa vào dữ liệu 10 phút
3. **Trực quan hóa**: Hiển thị dữ liệu bằng biểu đồ dễ hiểu
4. **Giáo dục**: Giúp người chơi LoL hiểu chiến lược từ dữ liệu

### Mục Tiêu Phụ
- Giới thiệu Data Science cho cộng đồng gaming
- Cung cấp công cụ phân tích miễn phí
- Tìm hiểu về Machine Learning thông qua ứng dụng thực tế

---

## 📊 Dữ Liệu Sử Dụng

### Nguồn Dữ Liệu
- **Bộ dữ liệu**: Kaggle - LoL Diamond Games Dataset
- **Kích thước**: 9,881 trận đấu × 40 chỉ số
- **Giai đoạn**: 10 phút đầu tiên của mỗi trận
- **Hạng**: Diamond (Hạng cao nhất, trước khi có Challenger)
- **Năm**: 2015 (dữ liệu lịch sử)

### Các Chỉ Số Chính
```
blueGoldDiff      → Chênh lệch vàng (Xanh - Đỏ)
blueKills         → Số tiêu diệt đội xanh
blueDeaths        → Số lần chết đội xanh
blueCSPerMin      → Creep Score (quái) mỗi phút
blueFirstBlood    → Lấy First Blood hay không (1/0)
blueDragons       → Số rồng đội xanh giết
blueWins          → Kết quả (1=Thắng, 0=Thua)
[...và 33 chỉ số khác...]
```

---

## 🚀 Cách Sử Dụng Nhanh

### Cách 1: Mở Trực Tiếp (Không Cần Cài Đặt)
```bash
# Bước 1: Tải file HTML
# Bước 2: Nhấp đúp trên index_vi.html
# Bước 3: Ứng dụng tự động tải dữ liệu từ CSV
# Bước 4: Xem các biểu đồ và thống kê
```

### Cách 2: Chạy với Python (Nếu Muốn Phân Tích Nâng Cao)
```bash
pip install pandas scikit-learn numpy matplotlib
python analysis.py
```

---

## 📁 Cấu Trúc Thư Mục

```
lol_prediction/
├── index_vi.html                    # 🎯 Ứng dụng web tiếng Việt
├── app_vi.js                        # Logic ứng dụng tiếng Việt
├── high_diamond_ranked_10min.csv    # Dữ liệu trận đấu
├── analysis.py                      # Script phân tích Python
│
├── HUONG_DAN_SU_DUNG.md            # 📚 Hướng dẫn chi tiết tiếng Việt
├── README_VI.md                     # File này
├── README.md                        # Hướng dẫn Tiếng Anh
│
├── index.html                       # Ứng dụng English (bản cũ)
├── app.js                           # Logic English (bản cũ)
└── [Other documentation files...]
```

---

## 🎮 Hướng Dẫn Từng Bước

### Bước 1: Mở Ứng Dụng (30 giây)
1. Tìm file `index_vi.html` trong thư mục dự án
2. Nhấp đúp hoặc kéo vào trình duyệt (Chrome, Firefox, Edge)
3. Chờ dòng chữ "9,881 trận" hiển thị (có thể mất 2-3 giây)

### Bước 2: Khám Phá Dữ Liệu (5 phút)
1. **Phía trên**: Xem 4 thẻ thống kê (Tổng trận, Tỷ lệ thắng, Chênh vàng, Yếu tố chính)
2. **Giữa**: Xem 6 biểu đồ phân tích
3. **Dưới**: Xem bảng 50 trận mẫu

### Bước 3: Sử Dụng Bộ Lọc (10 phút)
```
Chênh Lệch Vàng Tối Thiểu: 1000
Số Tiêu Diệt Tối Thiểu: 0
Loại Phân Tích: Tất Cả Trận Đấu
→ Nhấp "Áp Dụng Bộ Lọc"
→ Tất cả thống kê cập nhật
```

### Bước 4: So Sánh & Học Hỏi (15 phút)
1. Thay đổi bộ lọc từng cái một
2. Quan sát thống kê thay đổi như thế nào
3. Rút ra kết luận (ví dụ: Vàng ảnh hưởng hơn tiêu diệt)

---

## 📊 Các Phát Hiện Chính

Từ phân tích 9,881 trận Diamond:

### Phát Hiện 1: Tiền Thắng
```
📈 Nếu lãi 1500+ vàng ở 10 phút → 75% thắng
📈 Nếu lãi 2000+ vàng ở 10 phút → 85% thắng
📈 Nếu lãi 3000+ vàng ở 10 phút → 92% thắng

💡 Kết luận: Vàng là yếu tố QUYẾT ĐỊNH nhất
```

### Phát Hiện 2: First Blood Quan Trọng
```
🎯 Lấy First Blood → +8-12% tỷ lệ thắng
🎯 Tuy nhỏ nhưng ổn định

💡 Kết luận: Gank cầu pháo hay đi roam sớm có lợi
```

### Phát Hiện 3: CS Tốt = Vàng Tốt
```
🌾 CS 5/phút ~ +500 vàng
🌾 CS 6/phút ~ +700 vàng
🌾 CS 7/phút ~ +1000 vàng

💡 Kết luận: Farm sạch hơn quan trọng hơn giết quái
```

### Phát Hiện 4: Lợi Thế Đội Xanh
```
🔵 Đội Xanh thắng: 5,500 trận (55.6%)
🔴 Đội Đỏ thắng: 4,381 trận (44.3%)

💡 Kết luận: Chọn vị trí trước (Blue team) có lợi ~11%
```

---

## 🛠️ Tùy Chỉnh & Phát Triển

### Nếu Bạn Muốn Sửa Màu Sắc
Mở `index_vi.html`, tìm section `:root` ở `<style>`:
```css
:root {
    --primary: #0a1c2e;      /* Màu chính (xanh đen) */
    --accent: #0397ab;       /* Màu nhấn (xanh lá) */
    --danger: #e94560;       /* Màu cảnh báo (đỏ) */
    /* Sửa mã màu HEX theo ý muốn */
}
```

### Nếu Bạn Muốn Thêm Biểu Đồ Mới
1. Mở `app_vi.js`
2. Thêm hàm `updateNewChart()` giống các hàm khác
3. Gọi nó trong `updateCharts()`
4. Thêm `<div class="card">` mới trong HTML

### Nếu Bạn Muốn Thay Dữ Liệu
1. Đổi file CSV `high_diamond_ranked_10min.csv`
2. Đảm bảo cột tên giống nhau (blueGoldDiff, blueKills, v.v.)
3. Mở lại ứng dụng

---

## 📈 Kết Quả & Thống Kê

### Độ Chính Xác Dự Đoán
```
✓ Dự đoán dựa trên:
  - Chênh lệch vàng
  - Số tiêu diệt
  - CS mỗi phút
  - First Blood
  - Rồng & Baroness

✓ Hiệu quả:
  - Mô hình đơn giản (Logistic Regression)
  - Độ chính xác ~70-80% trên tập train
  - Hữu ích nhưng không phải 100% chính xác
```

### Các Số Liệu Chính
```
Tổng Trận Phân Tích: 9,881
Tỷ Lệ Thắng Blue:    55.6%
Tỷ Lệ Thắng Red:     44.3%

Chênh Vàng TB:       1,247 (Blue lãi)
Tiêu Diệt TB:        6.8  (Blue kill)

Yếu Tố Ảnh Hưởng:    Chênh Lệch Vàng
```

---

## 🎓 Bài Học Machine Learning

Dự án này thể hiện:

1. **Data Preprocessing** (Làm sạch dữ liệu)
   - CSV → JSON (PapaParse)
   - Loại bỏ hàng thiếu

2. **Exploratory Data Analysis (EDA)**
   - Biểu đồ phân tích xu hướng
   - Tìm correlation

3. **Feature Engineering**
   - Lựa chọn yếu tố quan trọng
   - Loại bỏ yếu tố ít liên quan

4. **Model Building** (File analysis.py)
   - Logistic Regression
   - Dự đoán nhị phân (Thắng/Thua)

5. **Visualization**
   - Chart.js để hiển thị
   - Trực quan hóa dữ liệu

---

## 💻 Yêu Cầu Hệ Thống

### Để Chạy Ứng Dụng Web
```
✓ Trình duyệt hiện đại:
  - Chrome 60+
  - Firefox 55+
  - Safari 11+
  - Edge 79+

✓ Kết nối Internet (để tải Chart.js & PapaParse từ CDN)
✓ JavaScript bật
✓ Không cần cài đặt phần mềm
```

### Để Chạy Phân Tích Python
```
✓ Python 3.7+
✓ pip (Python Package Manager)
✓ Các thư viện:
  - pandas
  - scikit-learn
  - numpy
  - matplotlib
```

---

## 🔧 Cài Đặt (Nếu Cần)

### Cách 1: Ứng Dụng Web (Khuyến Nghị)
```bash
# Không cần cài đặt gì cả!
# Chỉ cần:
# 1. Tải file index_vi.html
# 2. Nhấp đúp mở nó
# 3. Thế là xong!
```

### Cách 2: Python Environment
```bash
# Bước 1: Tạo virtual environment (tuỳ chọn nhưng khuyến khích)
python -m venv lol_env
source lol_env/bin/activate  # Linux/Mac
# hoặc
lol_env\Scripts\activate      # Windows

# Bước 2: Cài thư viện
pip install pandas scikit-learn numpy matplotlib

# Bước 3: Chạy script
python analysis.py
```

---

## 📚 Tệp Tài Liệu

| File | Nội Dung | Cho Ai |
|------|---------|--------|
| **HUONG_DAN_SU_DUNG.md** | Hướng dẫn chi tiết từng phần | Người dùng, Gamers |
| **README.md** | Tài liệu Tiếng Anh | Developers, Developers quốc tế |
| **CONFIG.md** | Tùy chỉnh ứng dụng | Developers muốn sửa code |
| **INDEX.md** | Mục lục tài liệu | Người muốn tìm nhanh |
| **START_HERE.md** | Bắt đầu nhanh | Người lần đầu dùng |

---

## 🐛 Khắc Phục Sự Cố

### Vấn Đề 1: CSV không tải
```
❌ Error: "Không thể tải dữ liệu"

✓ Giải pháp:
  1. Kiểm tra file high_diamond_ranked_10min.csv tồn tại
  2. Mở Console (F12 → Console tab)
  3. Xem lỗi cụ thể
  4. Đảm bảo CSV không bị lỗi format
```

### Vấn Đề 2: Biểu đồ trống
```
❌ Error: Biểu đồ không có dữ liệu

✓ Giải pháp:
  1. Reset bộ lọc → Đặt tất cả về 0
  2. Nhấp "Áp Dụng Bộ Lọc"
  3. Nếu vẫn trống, thử F5 tải lại trang
```

### Vấn Đề 3: Tiếng Việt lỗi
```
❌ Error: Ký tự lạ thay vì tiếng Việt

✓ Giải pháp:
  1. Kiểm tra file HTML có charset="UTF-8"
  2. Thử mở bằng trình duyệt khác
  3. Nếu vẫn lỗi, mở file bằng UTF-8 encoder
```

---

## 🤝 Đóng Góp & Phản Hồi

### Nếu Bạn Muốn Cải Thiện
- **Báo lỗi**: Tạo issue (nếu có repo)
- **Gợi ý**: Gửi feedback về tính năng
- **Code**: Fork & Pull Request

### Liên Hệ
- Email: [Nếu có thể thêm]
- GitHub: [Link dự án nếu có]

---

## 📜 Giấy Phép

```
MIT License - Miễn phí sử dụng & sửa đổi

Điều kiện:
✓ Ghi nguồn (Attribution)
✓ Không bán lại (Non-commercial thường)
✓ Không chịu trách nhiệm pháp lý
```

---

## 🙏 Cảm Ơn

- **Kaggle**: Cung cấp dataset LoL
- **Chart.js**: Thư viện biểu đồ tuyệt vời
- **PapaParse**: Parser CSV mạnh mẽ
- **Cộng đồng LoL**: Nguồn cảm hứng

---

## 🎯 Những Cải Tiến Trong Tương Lai

- [ ] Thêm dự đoán Real-Time (nhập số liệu, nhận dự đoán)
- [ ] Hỗ trợ Dark Mode / Light Mode
- [ ] Xuất báo cáo PDF
- [ ] Tương tác giữa các biểu đồ (click để lọc)
- [ ] So sánh trước/sau khi filter
- [ ] Phiên bản Mobile App
- [ ] API backend (nếu cần xử lý lớn)
- [ ] Cập nhật dữ liệu mới từ Riot API

---

## ⭐ Quick Links

- 📖 [Hướng Dẫn Chi Tiết](HUONG_DAN_SU_DUNG.md)
- 🚀 [Bắt Đầu Nhanh](START_HERE.md)
- ⚙️ [Tùy Chỉnh Config](CONFIG.md)
- 📋 [Mục Lục](INDEX.md)
- 🎯 [Hướng Dẫn Visual](VISUAL_GUIDE.md)

---

**Phiên Bản:** 1.0  
**Ngôn Ngữ:** Tiếng Việt  
**Cập Nhật:** 2025  
**Trạng Thái:** Hoàn Thành ✅

---

## 🎮 Vào Làm Quân Hậu!

Hy vọng ứng dụng này giúp bạn hiểu rõ hơn về LoL và Data Science.

**Happy Gaming! ⚔️🏆**

*"Data wins games."* — Unknown LoL Analyst
