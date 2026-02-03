// ==========================================
// 📊 MODULE: DATA LOADER
// Chịu trách nhiệm tải dữ liệu CSV
// ==========================================

function loadData() {
    Papa.parse('high_diamond_ranked_10min.csv', {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true,
        download: true,
        complete: (results) => {
            allData = results.data.filter(row => row.blueWins !== undefined);
            filteredData = [...allData];
            updateDashboard();
            console.log(`✅ Tải ${allData.length} trận đấu thành công`);
        },
        error: (err) => {
            console.error('❌ Lỗi tải dữ liệu:', err);
            document.getElementById('dataCount').textContent = 'Lỗi tải dữ liệu';
        }
    });
}
