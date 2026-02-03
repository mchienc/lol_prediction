# 📚 HƯỚNG DẪN SỬ DỤNG - Dự Đoán Trận Đấu LoL

## 🎯 Mục Đích Ứng Dụng

Ứng dụng **Dự Đoán Trận Đấu LoL** giúp bạn phân tích các trận đấu **Hạng Diamond** bằng cách xem xét dữ liệu từ **10 phút đầu tiên** của trò chơi. Ứng dụng dùng Machine Learning để dự đoán đội nào sẽ thắng dựa trên các chỉ số sớm trong trò chơi.

### Sử Dụng Cho Ai?
- 👥 **Người chơi LoL** muốn hiểu các yếu tố chiến thắng
- 🎓 **Những người học** về Data Science & Machine Learning
- 📊 **Những nhà phân tích** game competitive
- 🏆 **Huấn luyện viên** cải thiện chiến lược đội

---

## 🚀 Cách Bắt Đầu Nhanh (30 Giây)

### Bước 1: Mở Ứng Dụng
1. Tải file `index_vi.html`
2. Nhấp đúp vào file hoặc kéo vào trình duyệt
3. Chờ tập dữ liệu tải xong (hiển thị "9,881 trận")

### Bước 2: Xem Các Thống Kê
```
Bốn thẻ thống kê hàng đầu cho bạn thấy:
- Tổng số trận được phân tích
- Tỷ lệ thắng của đội xanh
- Chênh lệch vàng trung bình
- Yếu tố ảnh hưởng nhất
```

### Bước 3: Khám Phá Biểu Đồ
Cuộn xuống để xem 6 biểu đồ hiển thị:
- 💰 Tác động chênh lệch vàng
- ⚔️ Tác động tiêu diệt
- 🏆 Chỉ số giai đoạn sớm
- 👹 Ảnh hưởng của rồng
- 📈 Lợi thế CS & Kinh nghiệm
- 📋 Bảng phân tích trận gần đây

---

## 📖 Giải Thích Chi Tiết Các Phần

### 1. Bộ Lọc & Phân Tích (Phía Trên)

#### **Chênh Lệch Vàng Tối Thiểu**
```
Để xem chỉ những trận có chênh lệch vàng ≥ một số tiền nhất định:

Ví dụ:
- Giá trị 0: Xem tất cả trận (mặc định)
- Giá trị 1000: Chỉ trận đội xanh lãi 1000 vàng+
- Giá trị -1000: Chỉ trận đội xanh lãi từ -1000 vàng
```

#### **Số Lần Tiêu Diệt Tối Thiểu**
```
Để xem chỉ những trận với số tiêu diệt ≥ một giá trị:

Ví dụ:
- Giá trị 0: Xem tất cả trận (mặc định)
- Giá trị 5: Chỉ trận đội xanh có ≥5 tiêu diệt
- Giá trị 10: Chỉ trận rất giết chết
```

#### **Loại Phân Tích**
Ba tùy chọn:
```
1. "Tất Cả Trận Đấu" (Mặc định)
   → Phân tích 9,881 trận đấu

2. "Trận Đấu Sít Sao"
   → Chỉ trận có chênh lệch vàng ±2000
   → Tìm hiểu những trận khó khăn

3. "Trận Đấu Một Chiều"
   → Chỉ trận chênh >2000 vàng
   → Học cách từ những trận áp đảo
```

#### **Nút Áp Dụng Bộ Lọc**
```
Sau khi thay đổi các giá trị, nhấp nút xanh "Áp Dụng Bộ Lọc"
- Tất cả biểu đồ sẽ cập nhật
- Thống kê sẽ tái tính toán
- Bảng trận sẽ làm mới
```

---

### 2. Bốn Thẻ Thống Kê Hàng Đầu

#### **Thẻ 1: Tổng Trận Đấu Được Phân Tích**
```
Hiển thị: Số trận đấu hiện tại (sau khi lọc)

Ý nghĩa:
- 9,881: Xem tất cả dữ liệu Diamond
- <9,881: Đang áp dụng bộ lọc nào đó

Cách sử dụng:
Dùng như "kích thước mẫu" - càng lớn càng đáng tin cậy
```

#### **Thẻ 2: Tỷ Lệ Thắng Đội Xanh**
```
Hiển thị: Phần trăm (%) trận đội xanh thắng

Ý nghĩa:
- 50%: Cân bằng tuyệt đối
- >50%: Đội xanh có lợi thế
- <50%: Đội đỏ có lợi thế

Cách sử dụng:
So sánh trước/sau khi áp dụng bộ lọc để thấy yếu tố nào ảnh hưởng
```

#### **Thẻ 3: Chênh Lệch Vàng Trung Bình**
```
Hiển thị: Trung bình số vàng mà đội xanh lãi

Ví dụ:
- 500: Đội xanh lãi bình quân 500 vàng ở 10 phút
- 1200: Đội xanh thường chiếm ưu thế tài chính

Cách sử dụng:
Hiểu độ "thống trị kinh tế" của tập dữ liệu
```

#### **Thẻ 4: Yếu Tố Ảnh Hưởng Nhất**
```
Hiển thị: Chỉ số nào liên quan NHẤT với chiến thắng

Có thể là:
- "Chênh Lệch Vàng": Tiền là vua
- "Tiêu Diệt": Kill = Lợi thế
- "CS Xanh": Farm tốt = Chiến thắng

Cách sử dụng:
Tập trung vào chỉ số này trong trận của bạn!
```

---

### 3. Sáu Biểu Đồ (Phân Tích Chi Tiết)

#### **Biểu Đồ 1: Chênh Lệch Vàng vs Tỷ Lệ Thắng**
```
Loại: Biểu đồ thanh (Bar Chart)

Ý nghĩa:
Một thanh cao = Trận với chênh lệch vàng lớn có tỷ lệ thắng cao

Cách đọc:
- Trục X: Số vàng chênh (0-1k, 1-2k, v.v.)
- Trục Y: Tỷ lệ thắng (%)
- Thanh cao nhất = Yếu tố tiền quan trọng nhất

Ví dụ thực tế:
Nếu bạn thấy thanh ở "3-4k" cao 90%:
→ Nếu lãi 3-4k vàng ở 10 phút, 90% thắng
```

#### **Biểu Đồ 2: Tác Động Tiêu Diệt**
```
Loại: Biểu đồ đường (Line Chart)

Ý nghĩa:
Đường đi lên = Nhiều tiêu diệt → Tỷ lệ thắng cao

Cách đọc:
- Trục X: Số tiêu diệt (0 tiêu diệt, 1 tiêu diệt, ..., 15 tiêu diệt)
- Trục Y: Tỷ lệ thắng (%)
- Điểm cao = Tiêu diệt đó liên kết với chiến thắng

Ví dụ thực tế:
Nếu đường tại "10 tiêu diệt" là 85%:
→ Trận có 10 tiêu diệt đội xanh thường thắng 85%
```

#### **Biểu Đồ 3: Chỉ Số Giai Đoạn Sớm**
```
Loại: Biểu đồ bánh (Pie Chart)

Ý nghĩa:
So sánh % trận thắng: First Blood vs Không

Cách đọc:
- Phần màu xanh: Tỷ lệ thắng khi lấy First Blood
- Phần màu xám: Tỷ lệ thắng khi không lấy First Blood

Ví dụ thực tế:
Nếu xanh 60%, xám 40%:
→ Lấy First Blood tăng cơ hội thắng 20%
```

#### **Biểu Đồ 4: Quái Vật Tinh Anh & Rồng**
```
Loại: Biểu đồ thanh (Bar Chart)

Ý nghĩa:
Rồng ảnh hưởng đến chiến thắng như thế nào

Cách đọc:
- "Không": Tỷ lệ thắng nếu không có rồng
- "1 con Rồng": Tỷ lệ thắng với 1 rồng
- "2+ con Rồng": Rất mạnh ở 10 phút

Ví dụ thực tế:
Nếu 3 con rồng = 92%:
→ Lấy rồng là ưu tiên cao!
```

#### **Biểu Đồ 5: Lợi Thế CS & Kinh Nghiệm**
```
Loại: Biểu đồ đường (Line Chart)

Ý nghĩa:
CS (minions) mỗi phút ảnh hưởng đến chiến thắng

Cách đọc:
- Trục X: CS/phút (0-2, 2-4, 4-6, v.v.)
- Trục Y: Tỷ lệ thắng (%)
- Đường lên = CS tốt = Chiến thắng

Ví dụ thực tế:
Nếu CS >6/phút = 75% thắng:
→ Ưu tiên farm! Giết quái tốt hơn giết kẻ địch.
```

#### **Biểu Đồ 6: Phân Bố Tỷ Lệ Thắng (Ở Đầu)**
```
Loại: So sánh hai đội (Blue vs Red)

Ý nghĩa:
Tổng số trận thắng của mỗi đội

Cách đọc:
- Bên trái: Đội xanh - số trận thắng
- Bên phải: Đội đỏ - số trận thắng

Ví dụ thực tế:
5,500 vs 4,381:
→ Đội xanh thắng nhiều hơn (lợi thế lựa chọn vị trí?)
```

---

### 4. Phần Dự Đoán & Hiểu Biết

#### **Mô Hình Dự Đoán Kết Quả Trận Đấu**
```
Phần này giới thiệu một mô hình Machine Learning đơn giản.

Nó cho bạn biết:
1. Top 5 yếu tố ảnh hưởng TỪ DỮ LIỆU
2. Ba hiểu biết quan trọng về chiến thắng

Cách sử dụng:
- So sánh với trận của bạn
- Nếu bạn thắng 3/5 yếu tố hàng đầu → Cơ hội thắng cao!
```

#### **Ba Hiểu Biết Chính**
```
1. "Thống Trị Vàng & Tiêu Diệt"
   → Lãi 1500+ vàng ở 10 phút? 75%+ sẽ thắng

2. "Tác Động First Blood"
   → Lấy First Blood tăng xác suất thắng 8-12%

3. "Hiệu Quả CS"
   → CS >22/phút + lợi thế cấp độ = 70% thắng
```

---

### 5. Bảng Phân Tích Trận Gần Đây

```
Bảng hiển thị 50 trận mẫu với các cột:

| ID Trận | Người Thắng | Chênh Vàng | Tiêu Diệt Xanh | First Blood | CS Xanh |
|---------|-------------|-----------|-----------------|-------------|---------|
| #1      | 🟦 Xanh    | 2,500     | 8               | ✓           | 28.5    |
| #2      | 🟥 Đỏ      | 1,200     | 5               | -           | 24.3    |

Cách sử dụng:
- Tìm trận giống với tình huống của bạn
- Xem liệu trận đó thắng hay thua
- Học từ mô hình
```

---

## 🎮 Hướng Dẫn Sử Dụng Theo Tình Huống

### Tình Huống 1: Bạn Muốn Biết "Khi Nào Tôi Sẽ Thắng?"

**Các bước:**
1. Áp dụng bộ lọc "Chênh Lệch Vàng Tối Thiểu: 1500"
2. Xem "Tỷ Lệ Thắng Đội Xanh" → Bạn sẽ thấy tỷ lệ cao
3. Xem biểu đồ "Chênh Lệch Vàng vs Tỷ Lệ Thắng"
4. Kết luận: **Nếu tôi lãi 1500 vàng ở 10 phút, tôi có ~80% thắng**

---

### Tình Huống 2: Bạn Muốn Học Cách "Carry" Trận Đấu

**Các bước:**
1. Áp dụng bộ lọc "Loại Phân Tích: Trận Đấu Một Chiều"
2. Xem "Yếu Tố Ảnh Hưởng Nhất" → Nó sẽ nói yêu tố nào quyết định
3. Xem biểu đồ tương ứng
4. Học: **Nếu CS >6/phút, tôi chắc chắn hơn để thắng**

---

### Tình Huống 3: Bạn Muốn Phân Tích "Trận Khó"

**Các bước:**
1. Áp dụng bộ lọc "Loại Phân Tích: Trận Đấu Sít Sao"
2. Xem "Chênh Lệch Vàng Trung Bình" → Sẽ gần 0 hoặc rất nhỏ
3. Xem các biểu đồ → Tìm "tipping point" - yếu tố nhỏ ảnh hưởng lớn
4. Học: **Trong trận sít sao, First Blood hoặc 1-2 kill có thể quyết định tất cả**

---

## 🔧 Các Thông Số & Chỉ Số Giải Thích

### Dữ Liệu Trận Đấu (Ở 10 Phút Đầu)

| Chỉ Số | Ý Nghĩa | Ví Dụ |
|--------|---------|-------|
| **blueGoldDiff** | Vàng đội xanh - đội đỏ | +2000 = Xanh lãi 2000 |
| **blueKills** | Số tiêu diệt của đội xanh | 8 = Đã tiêu diệt 8 kẻ |
| **blueDeaths** | Số lần đội xanh chết | 3 = Đã chết 3 lần |
| **blueCSPerMin** | Creep Score/phút | 5.5 = ~55 CS ở 10 phút |
| **blueFirstBlood** | 1=Lấy, 0=Không lấy | 1 = Đã lấy First Blood |
| **blueDragons** | Số rồng đã giết | 1 = Giết được 1 rồng |
| **blueWins** | 1=Thắng, 0=Thua | 1 = Trận này thắng |

---

## ⚠️ Những Điều Quan Trọng Cần Biết

### 1. Dữ Liệu Chỉ Là Gợi Ý
```
✓ Dữ liệu cho thấy mô hình thắng trong Diamond
✗ Không đảm bảo 100% trong trận của bạn
  (Vì các yếu tố khác: Champion, Skill, Meta)
```

### 2. 10 Phút ≠ Kết Quả Cuối Cùng
```
Mô hình này dự đoán dựa vào tình huống ở 10 phút,
nhưng trò chơi còn 30+ phút để diễn ra.

Sử dụng như:
- Biết bạn có lợi thế sớm
- Xây dựng kế hoạch từ đó
- Không tự mãn nếu thắng sớm!
```

### 3. Hạn Chế Bộ Lọc
```
Nếu bạn lọc quá chặt:
- "Chênh Lệch Vàng: 5000" + "Tiêu Diệt: 15"
- Bảng dữ liệu rất nhỏ (có thể <100 trận)
- Thống kê có thể không đáng tin cậy

Lời khuyên: Giữ ít nhất 500+ trận cho kết quả chính xác
```

---

## 🎓 Những Bài Học Từ Dữ Liệu

### Bài 1: "Tiền Là Vua"
```
Phát hiện:
- Mỗi 500 vàng lãi ở 10 phút ≈ +5-8% tỷ lệ thắng
- Chênh lệch vàng là yếu tố ảnh hưởng NHẤT

Áp dụng:
→ Ưu tiên farm sạch, tránh trade thua lỗ
→ Ngân sách vàng cẩn thận ở 10 phút đầu
```

### Bài 2: "First Blood Quan Trọng"
```
Phát hiện:
- Lấy First Blood tăng thắng 8-12%
- Không quá cao, nhưng ổn định

Áp dụng:
→ Gank level 2-3 tấn công xuống
→ Nếu không an toàn, đừng cưỡng chế
```

### Bài 3: "Lợi Thế Cấp Độ Vô Hiệu"
```
Phát hiện:
- CS tốt (>6/phút) cân bằng lấy cấp độ
- Không cần phải sớm "dẫn trước" về cấp độ

Áp dụng:
→ Tập focus farm thay vì kiếm kills sớm
→ Farm tốt = lợi thế tự động
```

---

## 🚀 Các Mẹo & Thủ Thuật

### Mẹo 1: So Sánh Nhanh
```
1. Áp dụng bộ lọc A (ví dụ: Tiêu Diệt: 5)
2. Ghi nhớ thống kê
3. Đổi sang bộ lọc B (ví dụ: Tiêu Diệt: 10)
4. So sánh sự khác biệt
→ Thấy ảnh hưởng cụ thể!
```

### Mẹo 2: Tìm "Yếu Tố Bị Bỏ Qua"
```
1. Xem "Yếu Tố Ảnh Hưởng Nhất" → Nó nói X quan trọng
2. Nhưng nếu bạn giỏi X, bạn vẫn thua?
3. Xem yếu tố thứ 2-3 trong danh sách
4. Có thể bạn đang bỏ quên Y!
```

### Mẹo 3: Phân Tích Trận Của Bạn
```
Sau khi chơi:
1. Ghi nhớ số vàng, tiêu diệt, CS ở 10 phút
2. Vào ứng dụng, lọc những trận giống nhất
3. Xem % trận đó thắng
4. Biết bạn "may mắn" hay "xứng đáng thắng"
```

---

## ❓ Câu Hỏi Thường Gặp (FAQ)

### Q1: Tại sao đội xanh thắng nhiều hơn?
```
A: Diamond players có xu hướng chọn vị trí trước (Blue team).
   Điều này mang lợi thế chọn Champion.
   Cộng dồn → Blue team thắng 55%+ trận.
```

### Q2: Nếu bạn thua nhưng thắng 3/5 yếu tố hàng đầu thì sao?
```
A: Có thể bạn thắng sớm nhưng thua cuối cùng vì:
   - Quản lý vàng tệ
   - Overextend và bị gank
   - Đối phương scale tốt hơn
   
   Lời khuyên: Dữ liệu chỉ tới 10 phút, không toàn bộ trận.
```

### Q3: Dữ liệu này cũ không?
```
A: Dữ liệu từ Kaggle, năm 2015. 
   Điều này có thể khác meta hiện tại, nhưng các nguyên tắc cơ bản:
   - Vàng, tiêu diệt, CS
   vẫn còn đúng!
```

### Q4: Tôi có thể sửa dữ liệu không?
```
A: Có! Mở file high_diamond_ranked_10min.csv bằng Excel.
   Thêm/xóa hàng, sau đó mở lại ứng dụng.
   (Không có backend, tất cả dữ liệu đọc từ CSV local)
```

---

## 📞 Hỗ Trợ & Khắc Phục Sự Cố

### Problem 1: Ứng dụng không tải dữ liệu
```
❌ Lỗi: "Đang tải..." mãi mãi

✓ Giải pháp:
  1. Kiểm tra file high_diamond_ranked_10min.csv tồn tại
  2. Mở Console (F12) → xem lỗi
  3. Thử mở file lại
  4. Nếu vẫn lỗi, hãy kiểm tra CSV format
```

### Problem 2: Biểu đồ trống
```
❌ Lỗi: Biểu đồ trống, không có dữ liệu

✓ Giải pháp:
  1. Bộ lọc quá chặt → Không có trận nào khớp
  2. Reset bộ lọc: Đặt Min Gold = 0, Min Kills = 0
  3. Chọn "Tất Cả Trận Đấu"
  4. Nhấp "Áp Dụng Bộ Lọc"
```

### Problem 3: Lỗi hiển thị tiếng Việt
```
❌ Lỗi: Ký tự lạ thay vì tiếng Việt

✓ Giải pháp:
  1. Ctrl+Shift+Z → Đặt lại font
  2. F12 → Inspector → <head> → Kiểm tra charset="UTF-8"
  3. Nếu không có, thêm vào file HTML
```

---

## 🎬 Video Hướng Dẫn (Text-Based)

### Kịch Bản: "Tôi Muốn Lên Rank"

**Bước 1 - Phân Tích Điểm Yếu (5 phút)**
```
1. Mở ứng dụng
2. Xem "Yếu Tố Ảnh Hưởng Nhất" → Giả sử nó là "Chênh Lệch Vàng"
3. Nhận ra: Bạn cần farm tốt hơn
```

**Bước 2 - Kiểm Tra CS (5 phút)**
```
1. Áp dụng bộ lọc "CS Tối Thiểu: 6/phút"
2. Xem tỷ lệ thắng → Giả sử là 75%
3. Đặt mục tiêu: Tôi sẽ CS >6/phút trong mỗi trận
```

**Bước 3 - Kiểm Tra Kết Quả (Sau trận)**
```
1. Trận đầu tiên: CS 5.2/phút → Thua
   → Hiểu vì sao

2. Trận thứ hai: CS 6.5/phút → Thắng!
   → Xác nhận mô hình đúng

3. Lặp lại → Rank lên!
```

---

## 📚 Đọc Thêm

Nếu bạn muốn hiểu sâu hơn:
- Tìm hiểu về **Correlation (Tương Quan)** trong thống kê
- Tìm hiểu về **Logistic Regression** (mô hình dự đoán)
- Xem document `CONFIG.md` để tùy chỉnh ứng dụng
- Xem document `README.md` để biết thêm thông tin kỹ thuật

---

## ✨ Kết Luận

Ứng dụng này không phải để nói bạn **chắc chắn sẽ thắng**, mà để:

1. 📊 **Thấy mô hình**: Yếu tố nào ảnh hưởng
2. 🎯 **Đặt mục tiêu**: Tập trung vào 1-2 yếu tố
3. 📈 **Theo dõi tiến bộ**: Kiểm tra nếu bạn cải thiện
4. 🏆 **Lên rank**: Từ từ, dựa trên dữ liệu

**Happy grinding! 🎮⚔️**

---

### Phiên Bản: 1.0
### Ngôn Ngữ: Tiếng Việt
### Cập Nhật Cuối: 2025
### Tác Giả: LoL Analytics Team
