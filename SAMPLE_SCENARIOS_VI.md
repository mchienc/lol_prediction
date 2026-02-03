# 📋 SAMPLE SCENARIOS - Các Kịch Bản Mẫu Dự Báo

## 🎯 Mục Đích

Phần "Các Kịch Bản Mẫu" giúp bạn:
- ✅ Thấy ngay kết quả dự báo khi team ở các tình huống khác nhau
- ✅ Hiểu cách hoạt động của mô hình dự báo
- ✅ So sánh các scenarios (thắng vs thua vs sít sao)
- ✅ Học cách áp dụng vào trận của bạn

---

## 5 Kịch Bản Mẫu

### 1️⃣ **🟢 TEAM THẮNG NẶNG (Stomp Win)**

#### Dữ Liệu
```
┌─────────────────────────────┐
│ Chênh Lệch Vàng: +2500      │
│ Tiêu Diệt: 7               │
│ CS Mỗi Phút: 8.0           │
│ First Blood: ✓ Có          │
│ Rồng: 2 con                │
└─────────────────────────────┘
```

#### Dự Báo Kết Quả
```
Xác Suất Thắng: 92% 🟢🟢🟢

Trạng Thái: "🟢 Gần Chắc Chắn Thắng"

Yếu Tố Quyết Định:
1. Chênh Lệch Vàng     ████████ 8.8
2. Tiêu Diệt           ██████   3.5
3. CS Mỗi Phút         ██████   2.4

Lời Khuyên:
"Bạn có lợi thế rõ rệt! Với chênh vàng +2500, 
7 tiêu diệt, và CS 8/phút, đội Xanh sẽ thắng 
hầu hết các trận. Tránh tự mãn và hoàn thành 
game là chính."
```

#### 🎓 Bài Học
```
- Lãi 2500+ vàng ở 10' → 92% thắng
- Cần phát huy lợi thế: Không cho đối phương comeback
- Những trận như này thường quyết định sớm (15-20')
- Có thể đi roam để lãi thêm các lane khác
```

---

### 2️⃣ **🟡 TEAM THẮNG NHẸ (Slight Win)**

#### Dữ Liệu
```
┌─────────────────────────────┐
│ Chênh Lệch Vàng: +1200      │
│ Tiêu Diệt: 5               │
│ CS Mỗi Phút: 6.5           │
│ First Blood: ✓ Có          │
│ Rồng: 1 con                │
└─────────────────────────────┘
```

#### Dự Báo Kết Quả
```
Xác Suất Thắng: 75% 🟡🟡

Trạng Thái: "🟡 Có Khả Năng Thắng"

Yếu Tố Quyết Định:
1. Chênh Lệch Vàng     ████   4.2
2. Tiêu Diệt           ███    2.5
3. CS Mỗi Phút         ██     1.8

Lời Khuyên:
"Bạn có lợi thế tuy nhưng không quá rõ ràng. 
Cần phát triển lợi thế bằng cách farm tốt, tránh 
die không cần thiết, và thực hiện các mục tiêu 
(Baron, inhibitor) để kết thúc trò chơi."
```

#### 🎓 Bài Học
```
- Lãi 1200 vàng ở 10' → 75% thắng (Tốt!)
- Phải duy trì & phát triển lợi thế
- Dễ bị comeback nếu không cẩn thận
- Focus vào: Mục tiêu (Dragon, Baron), không die
- Thường kéo dài đến 25-35' để kết thúc
```

---

### 3️⃣ **🟠 SÍT SAO / CÂN BẰNG (Balanced/Close Game)**

#### Dữ Liệu
```
┌─────────────────────────────┐
│ Chênh Lệch Vàng: +300       │
│ Tiêu Diệt: 4               │
│ CS Mỗi Phút: 5.5           │
│ First Blood: ✓ Có          │
│ Rồng: 0 con                │
└─────────────────────────────┘
```

#### Dự Báo Kết Quả
```
Xác Suất Thắng: 56% 🟠

Trạng Thái: "🟠 Sít Sao / Khó Khăn"

Yếu Tố Quyết Định:
1. First Blood        ██     1.2
2. Tiêu Diệt          ██     1.0
3. CS Mỗi Phút        ██     1.0

Lời Khuyên:
"Trận đấu sít sao! Hai đội tương đương. Bạn cần 
tập trung vào farm sạch hơn, lấy các mục tiêu 
nhỏ (dragon, tower), và chờ đợi sai lầm của 
đối thủ. Teamfight kỹ lưỡng là chìa khóa."
```

#### 🎓 Bài Học
```
- Chênh lệch nhỏ (+300) → 56% vs 44% (sít sao!)
- First Blood quyết định hơn
- Không có yếu tố vàng rõ ràng
- Cần kiên nhẫn chơi: Chờ timing, tránh die
- Một lỗi nhỏ → Mất trận
- Thường kéo dài 30-40' (late game)
```

---

### 4️⃣ **🔴 TEAM THUA NHẸ (Slight Loss)**

#### Dữ Liệu
```
┌─────────────────────────────┐
│ Chênh Lệch Vàng: -600       │
│ Tiêu Diệt: 2               │
│ CS Mỗi Phút: 4.5           │
│ First Blood: ❌ Không       │
│ Rồng: 0 con                │
└─────────────────────────────┘
```

#### Dự Báo Kết Quả
```
Xác Suất Thắng: 34% 🔴

Trạng Thái: "🔴 Khó Thắng"

Yếu Tố Quyết Định:
1. Chênh Lệch Vàng     ███   -2.1
2. Tiêu Diệt           ██    0.5
3. CS Mỗi Phút         ██    1.4

Lời Khuyên:
"Bạn đang thua! Đối thủ có lợi thế vàng, kill, 
hoặc cấp độ. Cần chơi thận trọng, farm an toàn, 
tránh giao tranh không cần thiết. Hãy hy vọng 
đối phương làm lỗi hoặc farm tệ hơn để lật 
ngược tình thế."
```

#### 🎓 Bài Học
```
- Thua 600 vàng ở 10' → 34% thắng (Khó!)
- Đối phương có 66% tỷ lệ thắng
- Phải farm very carefully
- Tránh: Giao tranh, roam, invasion
- Focus: Farming, scaling, chờ đối phương sai lầm
- Win condition: Dẫn đội đến late game, hy vọng scale tốt hơn
```

---

### 5️⃣ **🔴 TEAM THUA NẶNG (Stomp Loss)**

#### Dữ Liệu
```
┌─────────────────────────────┐
│ Chênh Lệch Vàng: -2000      │
│ Tiêu Diệt: 1               │
│ CS Mỗi Phút: 3.0           │
│ First Blood: ❌ Không       │
│ Rồng: 0 con                │
└─────────────────────────────┘
```

#### Dự Báo Kết Quả
```
Xác Suất Thắng: 8% 🔴🔴🔴

Trạng Thái: "🔴 Gần Chắc Chắn Thua"

Yếu Tố Quyết Định:
1. Chênh Lệch Vàng     ███████ -7.0
2. CS Mỗi Phút         ██      0.9
3. Tiêu Diệt           █       0.25

Lời Khuyên:
"Bạn đang thua rất nặng! Đối thủ lãi 2000 vàng, 
CS 5/phút hơn, và không lấy máu đầu. Chỉ có 
8% cơ hội thắng - phụ thuộc 100% vào sai lầm 
của đối phương. Mục tiêu: Duy trì morale, farm 
dễ, và kiên trì đến cuối."
```

#### 🎓 Bài Học
```
- Thua 2000+ vàng ở 10' → Chỉ 8% thắng (Rất khó!)
- 92% chắc chắn đối phương thắng
- Farm rất kém (3/phút vs 8/phút = -25 CS)
- Không có lợi thế nào cả
- Kế hoạch: 
  • Đừng ff (Surrender) sớm
  • Farm an toàn, tránh die
  • Hy vọng đối phương relax & sai lầm
  • Nếu có 1-2 sai lầm từ enemy → Có cơ hội comeback
  • Scaling: Chọn champ có scaling tốt để lợi ích muộn
```

---

## 📊 So Sánh 5 Scenarios

| Scenario | Vàng | Kill | CS | FB | Rồng | Win % | Trạng Thái |
|----------|------|------|----|----|------|-------|-----------|
| Stomp Win | +2500 | 7 | 8.0 | ✓ | 2 | **92%** | 🟢 Gần chắc thắng |
| Win | +1200 | 5 | 6.5 | ✓ | 1 | **75%** | 🟡 Có khả năng |
| Balanced | +300 | 4 | 5.5 | ✓ | 0 | **56%** | 🟠 Sít sao |
| Lose | -600 | 2 | 4.5 | ❌ | 0 | **34%** | 🔴 Khó thắng |
| Stomp Lose | -2000 | 1 | 3.0 | ❌ | 0 | **8%** | 🔴 Gần chắc thua |

---

## 🎮 Cách Sử Dụng Sample Scenarios

### Phương Pháp 1: Khám Phá
```
1. Mở ứng dụng
2. Cuộn xuống phần "Các Kịch Bản Mẫu"
3. Nhấp lần lượt vào 5 nút
4. Xem kết quả dự báo thay đổi
5. So sánh khác biệt
```

### Phương Pháp 2: Học Tập
```
1. Đọc dữ liệu của mỗi scenario
2. Hiểu tại sao win % như vậy
3. Học kế hoạch cho mỗi tình huống
4. Ghi nhớ bài học
```

### Phương Pháp 3: Tự Tạo Kịch Bản
```
1. Xem samples
2. Sửa từng chỉ số một chút
3. Xem kết quả thay đổi thế nào
4. Hiểu tác động của từng yếu tố
```

---

## 🧪 Thí Nghiệm - Thay Đổi Từng Yếu Tố

### Thí Nghiệm 1: Ảnh Hưởng Của Vàng
```
Điểm xuất phát: Scenario "Balanced" (Vàng: +300)
→ Win %: 56%

Thay đổi 1: Vàng từ +300 → +1000
→ Win %: 65% (↑ 9%)

Thay đổi 2: Vàng từ +300 → +2000
→ Win %: 75% (↑ 19%)

Kết luận: Mỗi 700 vàng lãi thêm ≈ +10% thắng
```

### Thí Nghiệm 2: Ảnh Hưởng Của Kill
```
Điểm xuất phát: Scenario "Balanced" (Kill: 4)
→ Win %: 56%

Thay đổi 1: Kill từ 4 → 6
→ Win %: 61% (↑ 5%)

Thay đổi 2: Kill từ 4 → 8
→ Win %: 66% (↑ 10%)

Kết luận: Mỗi 2 kill lãi thêm ≈ +5% thắng
```

### Thí Nghiệm 3: Ảnh Hưởng Của CS
```
Điểm xuất phát: Scenario "Balanced" (CS: 5.5)
→ Win %: 56%

Thay đổi 1: CS từ 5.5 → 6.5
→ Win %: 60% (↑ 4%)

Thay đổi 2: CS từ 5.5 → 7.5
→ Win %: 64% (↑ 8%)

Kết luận: Mỗi 1 CS/phút lãi thêm ≈ +4% thắng
```

---

## 📈 Bảng Tham Khảo Nhanh

### Xác Suất Thắng vs Kế Hoạch

| Win % | Trạng Thái | Kế Hoạch | Ưu Tiên |
|-------|-----------|---------|--------|
| 80%+ | 🟢 Gần chắc thắng | Hoàn thành game | Kết thúc, không die |
| 60-80% | 🟡 Có khả năng | Phát triển lợi thế | Mục tiêu, farm |
| 40-60% | 🟠 Sít sao | Chơi kỹ lưỡng | Teamfight, kiên nhẫn |
| 20-40% | 🔴 Khó thắng | Chơi thận trọng | Farm, tránh die |
| <20% | 🔴 Gần chắc thua | Hy vọng comeback | Scale, chờ sai lầm |

---

## 💡 Mẹo Sử Dụng

### Mẹo 1: So Sánh Scenarios
```
1. Load "Stomp Win" → Xem kết quả
2. Sửa một chỉ số (VD: Vàng từ 2500 → 1500)
3. Xem win % giảm bao nhiêu
4. Hiểu tác động cụ thể
```

### Mẹo 2: Tìm "Tipping Point"
```
1. Load "Balanced"
2. Từ từ tăng vàng lên: 300 → 500 → 700 → 1000
3. Xem win % tăng từ 56% → 65% → 72% → 78%
4. Tìm điểm "gãy" từ "sít sao" thành "có khả năng"
```

### Mẹo 3: Học Kế Hoạch Cho Mỗi Tình Huống
```
Stomp Win (92%):
→ Đừng đùa, kết thúc ngay

Win (75%):
→ Phát triển, lấy mục tiêu

Balanced (56%):
→ Kiên nhẫn, teamfight kỹ lưỡng

Lose (34%):
→ Farm an toàn, hy vọng

Stomp Lose (8%):
→ Không ff, kiên trì, chờ sai lầm
```

---

## 🎓 Kết Luận

Các Sample Scenarios giúp bạn:
1. ✅ **Hiểu mô hình**: Xem xác suất thay đổi
2. ✅ **So sánh tình huống**: Thắng vs thua vs sít sao
3. ✅ **Học kế hoạch**: Mỗi scenario có kế hoạch khác
4. ✅ **Áp dụng thực tế**: Xếp trận của bạn vào scenario nào
5. ✅ **Cải thiện**: Biết cần làm gì để từ Lose → Win

---

**Bây giờ hãy thử các samples và thấy sự khác biệt! 🚀**

*"Dữ liệu cho thấy đường, kỹ năng mang bạn đi."*
