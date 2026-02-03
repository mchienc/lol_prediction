// =========================================
// 🎮 MAIN APPLICATION FILE
// Điểm khởi đầu - import tất cả modules
// =========================================

// Cấu hình biểu đồ Chart.js
Chart.defaults.color = '#c0c6cc';
Chart.defaults.borderColor = 'rgba(3, 151, 171, 0.2)';

// ==========================================
// 📊 BIẾN TOÀN CỤC
// ==========================================
let allData = [];
let filteredData = [];
let charts = {};

// ==========================================
// 🚀 KHỞI ĐỘNG ỨNG DỤNG
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Khởi động ứng dụng...');
    loadData();
});

// ==========================================
// 📊 CẬP NHẬT BẢNG ĐIỀU KHIỂN
// ==========================================
function updateDashboard() {
    console.log('📊 Cập nhật bảng điều khiển...');
    updateStats();
    updateCharts();
    updateMatchTable();
    updateFeatureImportance();
}

// ==========================================
// 📝 GHI CHÚ MODULE
// ==========================================
/*
Modules được import:
1. modules/data-loader.js       - loadData()
2. modules/statistics.js        - calculateCorrelation(), createBins(), updateStats()
3. modules/charts.js            - updateCharts(), các hàm vẽ biểu đồ
4. modules/filters.js           - applyFilters(), resetFilters()
5. modules/prediction.js        - loadSample(), predictMatch()
6. modules/ui.js                - updateMatchTable(), updateFeatureImportance()

Thứ tự load: Xác định trong index_vi.html
*/
